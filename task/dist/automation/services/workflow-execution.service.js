"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var WorkflowExecutionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowExecutionService = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const expression_evaluator_service_1 = require("./expression-evaluator.service");
const workflow_definitions_loader_service_1 = require("./workflow-definitions-loader.service");
const automation_discovery_service_1 = require("./automation-discovery.service");
let WorkflowExecutionService = WorkflowExecutionService_1 = class WorkflowExecutionService {
    constructor(commandBus, queryBus, expressionEvaluator, workflowDefinitionsLoader, automationDiscovery) {
        this.commandBus = commandBus;
        this.queryBus = queryBus;
        this.expressionEvaluator = expressionEvaluator;
        this.workflowDefinitionsLoader = workflowDefinitionsLoader;
        this.automationDiscovery = automationDiscovery;
        this.logger = new common_1.Logger(WorkflowExecutionService_1.name);
        this.nodeTypeHandlers = [];
        this.initializeNodeTypeHandlers();
    }
    initializeNodeTypeHandlers() {
        this.nodeTypeHandlers.push({
            pattern: /^query\.(.+)$/,
            handler: (node, context) => this.executeQuery(node, context),
        });
        this.nodeTypeHandlers.push({
            pattern: /^command\.(.+)$/,
            handler: (node, context) => this.executeCommand(node, context),
        });
        this.nodeTypeHandlers.push({
            pattern: /^domainEvent$/,
            handler: (node, context) => Promise.resolve(this.executeDomainEvent(node, context)),
        });
    }
    async executeWorkflowsForEvent(event) {
        const workflows = this.getWorkflowsForEvent(event);
        this.logger.log(`Found ${workflows.length} workflows for event: ${event.name}`);
        for (const workflow of workflows) {
            if (!workflow.active) {
                this.logger.debug(`Skipping inactive workflow: ${workflow.name}`);
                continue;
            }
            try {
                await this.executeWorkflow(workflow, event);
            }
            catch (error) {
                this.logger.error(`Failed to execute workflow: ${workflow.name}`, error);
            }
        }
    }
    getWorkflowsForEvent(event) {
        const eventType = this.mapEventNameToType(event.name);
        return this.workflowDefinitionsLoader.getWorkflowsForEventType(eventType);
    }
    mapEventNameToType(eventName) {
        const eventMapping = {
            OrderCreated: 'OrderCreatedEvent',
            CustomerRegistered: 'CustomerRegisteredEvent',
            PaymentReceived: 'PaymentReceivedEvent',
        };
        return eventMapping[eventName] || eventName;
    }
    async executeWorkflow(workflow, triggerEvent) {
        this.logger.log(`Executing workflow: ${workflow.name}`);
        const executionContext = {};
        const startNode = workflow.nodes.find((node) => node.type === 'domainEvent');
        if (!startNode) {
            throw new Error(`No start node found in workflow: ${workflow.name}`);
        }
        executionContext['start'] = {
            data: this.extractEventData(triggerEvent),
        };
        await this.executeNode(startNode, workflow, executionContext);
    }
    async executeNode(currentNode, workflow, context) {
        this.logger.debug(`Executing node: ${currentNode.name} (${currentNode.type})`);
        try {
            const handler = this.findNodeTypeHandler(currentNode.type);
            if (!handler) {
                this.logger.warn(`No handler found for node type: ${currentNode.type}`);
                return;
            }
            const nodeResult = await handler.handler(currentNode, context);
            context[currentNode.name] = {
                data: nodeResult,
            };
            await this.executeConnectedNodes(currentNode, workflow, context);
        }
        catch (error) {
            this.logger.error(`Error executing node: ${currentNode.name}`, error);
            context[currentNode.name] = {
                data: null,
                error: error,
            };
            throw error;
        }
    }
    findNodeTypeHandler(nodeType) {
        return this.nodeTypeHandlers.find((handler) => handler.pattern.test(nodeType)) || null;
    }
    async executeConnectedNodes(currentNode, workflow, context) {
        const connections = workflow.connections[currentNode.name];
        if (!connections?.main)
            return;
        for (const connectionGroup of connections.main) {
            for (const connection of connectionGroup) {
                const nextNode = workflow.nodes.find((node) => node.name === connection.node);
                if (nextNode) {
                    await this.executeNode(nextNode, workflow, context);
                }
            }
        }
    }
    executeDomainEvent(node, context) {
        const data = context['start']?.data;
        return data;
    }
    async executeQuery(node, context) {
        const match = node.type.match(/^query\.(.+)$/);
        if (!match) {
            throw new Error(`Invalid query node type: ${node.type}`);
        }
        const queryType = match[1];
        const evaluatedParams = this.expressionEvaluator.evaluateObject(node.parameters, context);
        this.logger.debug(`Executing query: ${queryType}`);
        const nodeParams = this.ensureNodeParameters(evaluatedParams);
        const query = await this.automationDiscovery.createQuery(queryType, nodeParams);
        return await this.queryBus.execute(query);
    }
    async executeCommand(node, context) {
        const match = node.type.match(/^command\.(.+)$/);
        if (!match) {
            throw new Error(`Invalid command node type: ${node.type}`);
        }
        const commandType = match[1];
        const evaluatedParams = this.expressionEvaluator.evaluateObject(node.parameters, context);
        this.logger.debug(`Executing command: ${commandType}`);
        const nodeParams = this.ensureNodeParameters(evaluatedParams);
        const command = await this.automationDiscovery.createCommand(commandType, nodeParams);
        await this.commandBus.execute(command);
        return { success: true };
    }
    extractEventData(event) {
        const eventData = {};
        for (const [key, value] of Object.entries(event)) {
            if (key !== 'name' && value !== undefined && value !== null) {
                eventData[key] = value;
            }
        }
        return eventData;
    }
    ensureNodeParameters(obj) {
        if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
            return obj;
        }
        throw new Error('Invalid node parameters: expected object');
    }
    getRegistryStats() {
        return this.automationDiscovery.getRegistryStats();
    }
};
exports.WorkflowExecutionService = WorkflowExecutionService;
exports.WorkflowExecutionService = WorkflowExecutionService = WorkflowExecutionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cqrs_1.CommandBus,
        cqrs_1.QueryBus,
        expression_evaluator_service_1.ExpressionEvaluatorService,
        workflow_definitions_loader_service_1.WorkflowDefinitionsLoaderService,
        automation_discovery_service_1.AutomationDiscoveryService])
], WorkflowExecutionService);
//# sourceMappingURL=workflow-execution.service.js.map