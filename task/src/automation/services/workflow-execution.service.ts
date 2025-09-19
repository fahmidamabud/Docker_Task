import { Injectable, Logger } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ExpressionEvaluatorService } from './expression-evaluator.service';
import { WorkflowDefinitionsLoaderService } from './workflow-definitions-loader.service';
import { AutomationDiscoveryService } from './automation-discovery.service';
import {
  DomainEvent,
  ExecutionContext,
  NodeTypeHandler,
  WorkflowDefinition,
  WorkflowNode,
  WorkflowNodeResult,
  NodeParameters,
  WorkflowEventData,
} from '../automation.types';

@Injectable()
export class WorkflowExecutionService {
  private readonly logger = new Logger(WorkflowExecutionService.name);
  private readonly nodeTypeHandlers: NodeTypeHandler[] = [];

  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly expressionEvaluator: ExpressionEvaluatorService,
    private readonly workflowDefinitionsLoader: WorkflowDefinitionsLoaderService,
    private readonly automationDiscovery: AutomationDiscoveryService,
  ) {
    this.initializeNodeTypeHandlers();
  }

  private initializeNodeTypeHandlers(): void {
    // Register query handlers
    this.nodeTypeHandlers.push({
      pattern: /^query\.(.+)$/,
      handler: (node, context) => this.executeQuery(node, context),
    });

    // Register command handlers
    this.nodeTypeHandlers.push({
      pattern: /^command\.(.+)$/,
      handler: (node, context) => this.executeCommand(node, context),
    });

    // Register domain event handler
    this.nodeTypeHandlers.push({
      pattern: /^domainEvent$/,
      handler: (node, context) => Promise.resolve(this.executeDomainEvent(node, context)),
    });
  }

  async executeWorkflowsForEvent(event: DomainEvent): Promise<void> {
    const workflows = this.getWorkflowsForEvent(event);

    this.logger.log(`Found ${workflows.length} workflows for event: ${event.name}`);

    for (const workflow of workflows) {
      if (!workflow.active) {
        this.logger.debug(`Skipping inactive workflow: ${workflow.name}`);
        continue;
      }

      try {
        await this.executeWorkflow(workflow, event);
      } catch (error) {
        this.logger.error(`Failed to execute workflow: ${workflow.name}`, error);
      }
    }
  }

  private getWorkflowsForEvent(event: DomainEvent): WorkflowDefinition[] {
    const eventType = this.mapEventNameToType(event.name as string);
    return this.workflowDefinitionsLoader.getWorkflowsForEventType(eventType);
  }

  private mapEventNameToType(eventName: string): string {
    const eventMapping: Record<string, string> = {
      OrderCreated: 'OrderCreatedEvent',
      CustomerRegistered: 'CustomerRegisteredEvent',
      PaymentReceived: 'PaymentReceivedEvent',
    };

    return eventMapping[eventName] || eventName;
  }

  private async executeWorkflow(workflow: WorkflowDefinition, triggerEvent: DomainEvent): Promise<void> {
    this.logger.log(`Executing workflow: ${workflow.name}`);

    const executionContext: ExecutionContext = {};
    const startNode = workflow.nodes.find((node) => node.type === 'domainEvent');

    if (!startNode) {
      throw new Error(`No start node found in workflow: ${workflow.name}`);
    }

    // Initialize context with trigger event data
    executionContext['start'] = {
      data: this.extractEventData(triggerEvent),
    };

    // Execute workflow starting from the start node
    await this.executeNode(startNode, workflow, executionContext);
  }

  private async executeNode(
    currentNode: WorkflowNode,
    workflow: WorkflowDefinition,
    context: ExecutionContext,
  ): Promise<void> {
    this.logger.debug(`Executing node: ${currentNode.name} (${currentNode.type})`);

    try {
      // Find matching handler for node type
      const handler = this.findNodeTypeHandler(currentNode.type);
      if (!handler) {
        this.logger.warn(`No handler found for node type: ${currentNode.type}`);
        return;
      }

      const nodeResult = await handler.handler(currentNode, context);

      // Store result in context
      context[currentNode.name] = {
        data: nodeResult,
      };

      // Execute connected nodes
      await this.executeConnectedNodes(currentNode, workflow, context);
    } catch (error) {
      this.logger.error(`Error executing node: ${currentNode.name}`, error as Error);
      context[currentNode.name] = {
        data: null,
        error: error as Error,
      };
      throw error;
    }
  }

  private findNodeTypeHandler(nodeType: string): NodeTypeHandler | null {
    return this.nodeTypeHandlers.find((handler) => handler.pattern.test(nodeType)) || null;
  }

  private async executeConnectedNodes(
    currentNode: WorkflowNode,
    workflow: WorkflowDefinition,
    context: ExecutionContext,
  ): Promise<void> {
    const connections = workflow.connections[currentNode.name];
    if (!connections?.main) return;

    for (const connectionGroup of connections.main) {
      for (const connection of connectionGroup) {
        const nextNode = workflow.nodes.find((node) => node.name === connection.node);
        if (nextNode) {
          await this.executeNode(nextNode, workflow, context);
        }
      }
    }
  }

  private executeDomainEvent(node: WorkflowNode, context: ExecutionContext): WorkflowEventData | null {
    // Domain event node - return the data already in context
    const data = context['start']?.data;
    return data as WorkflowEventData | null;
  }

  private async executeQuery(node: WorkflowNode, context: ExecutionContext): Promise<unknown> {
    const match = node.type.match(/^query\.(.+)$/);
    if (!match) {
      throw new Error(`Invalid query node type: ${node.type}`);
    }

    const queryType = match[1];
    const evaluatedParams = this.expressionEvaluator.evaluateObject(node.parameters, context);

    this.logger.debug(`Executing query: ${queryType}`);

    // Type guard to ensure evaluatedParams is a valid NodeParameters object
    const nodeParams = this.ensureNodeParameters(evaluatedParams);
    const query = await this.automationDiscovery.createQuery(queryType, nodeParams);

    return await this.queryBus.execute(query);
  }

  private async executeCommand(node: WorkflowNode, context: ExecutionContext): Promise<WorkflowNodeResult> {
    const match = node.type.match(/^command\.(.+)$/);
    if (!match) {
      throw new Error(`Invalid command node type: ${node.type}`);
    }

    const commandType = match[1];
    const evaluatedParams = this.expressionEvaluator.evaluateObject(node.parameters, context);

    this.logger.debug(`Executing command: ${commandType}`);

    // Type guard to ensure evaluatedParams is a valid NodeParameters object
    const nodeParams = this.ensureNodeParameters(evaluatedParams);
    const command = await this.automationDiscovery.createCommand(commandType, nodeParams);

    await this.commandBus.execute(command);
    return { success: true };
  }

  private extractEventData(event: DomainEvent): WorkflowEventData {
    const eventData: WorkflowEventData = {};

    // Copy all enumerable properties except 'name'
    for (const [key, value] of Object.entries(event)) {
      if (key !== 'name' && value !== undefined && value !== null) {
        eventData[key] = value;
      }
    }

    return eventData;
  }

  private ensureNodeParameters(obj: unknown): NodeParameters {
    if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
      return obj as NodeParameters;
    }
    throw new Error('Invalid node parameters: expected object');
  }

  /**
   * Get registry statistics for monitoring
   */
  getRegistryStats(): { queries: number; commands: number } {
    return this.automationDiscovery.getRegistryStats();
  }
}