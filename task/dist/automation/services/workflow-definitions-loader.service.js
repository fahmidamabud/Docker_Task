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
var WorkflowDefinitionsLoaderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowDefinitionsLoaderService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path_1 = require("path");
let WorkflowDefinitionsLoaderService = WorkflowDefinitionsLoaderService_1 = class WorkflowDefinitionsLoaderService {
    constructor() {
        this.logger = new common_1.Logger(WorkflowDefinitionsLoaderService_1.name);
        this.workflowDefinitions = null;
        this.loadWorkflowDefinitions();
    }
    getWorkflowDefinitions() {
        if (!this.workflowDefinitions) {
            this.loadWorkflowDefinitions();
        }
        return this.workflowDefinitions;
    }
    getActiveWorkflows() {
        const definitions = this.getWorkflowDefinitions();
        return definitions.workflows.filter((workflow) => workflow.active);
    }
    getWorkflowsForEventType(eventType) {
        const workflows = this.getActiveWorkflows();
        return workflows.filter((workflow) => {
            const startNode = workflow.nodes.find((node) => node.type === 'domainEvent');
            if (!startNode)
                return false;
            const nodeEventType = startNode.parameters?.event_type;
            return nodeEventType === eventType;
        });
    }
    loadWorkflowDefinitions() {
        try {
            const definitionsPath = (0, path_1.join)(__dirname, '..', 'workflow-definitions.json');
            const fileContent = (0, fs_1.readFileSync)(definitionsPath, 'utf-8');
            this.workflowDefinitions = JSON.parse(fileContent);
            this.logger.log(`Loaded ${this.workflowDefinitions.workflows.length} workflow definitions`);
        }
        catch (error) {
            this.logger.error('Failed to load workflow definitions', error);
            this.workflowDefinitions = { workflows: [] };
        }
    }
    reloadWorkflowDefinitions() {
        this.logger.log('Reloading workflow definitions');
        this.workflowDefinitions = null;
        this.loadWorkflowDefinitions();
    }
};
exports.WorkflowDefinitionsLoaderService = WorkflowDefinitionsLoaderService;
exports.WorkflowDefinitionsLoaderService = WorkflowDefinitionsLoaderService = WorkflowDefinitionsLoaderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], WorkflowDefinitionsLoaderService);
//# sourceMappingURL=workflow-definitions-loader.service.js.map