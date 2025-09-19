import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ExpressionEvaluatorService } from './expression-evaluator.service';
import { WorkflowDefinitionsLoaderService } from './workflow-definitions-loader.service';
import { AutomationDiscoveryService } from './automation-discovery.service';
import { DomainEvent } from '../automation.types';
export declare class WorkflowExecutionService {
    private readonly commandBus;
    private readonly queryBus;
    private readonly expressionEvaluator;
    private readonly workflowDefinitionsLoader;
    private readonly automationDiscovery;
    private readonly logger;
    private readonly nodeTypeHandlers;
    constructor(commandBus: CommandBus, queryBus: QueryBus, expressionEvaluator: ExpressionEvaluatorService, workflowDefinitionsLoader: WorkflowDefinitionsLoaderService, automationDiscovery: AutomationDiscoveryService);
    private initializeNodeTypeHandlers;
    executeWorkflowsForEvent(event: DomainEvent): Promise<void>;
    private getWorkflowsForEvent;
    private mapEventNameToType;
    private executeWorkflow;
    private executeNode;
    private findNodeTypeHandler;
    private executeConnectedNodes;
    private executeDomainEvent;
    private executeQuery;
    private executeCommand;
    private extractEventData;
    private ensureNodeParameters;
    getRegistryStats(): {
        queries: number;
        commands: number;
    };
}
