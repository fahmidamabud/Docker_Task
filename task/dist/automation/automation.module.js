"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const all_events_handler_1 = require("./all-events.handler");
const workflow_execution_service_1 = require("./services/workflow-execution.service");
const expression_evaluator_service_1 = require("./services/expression-evaluator.service");
const workflow_definitions_loader_service_1 = require("./services/workflow-definitions-loader.service");
const automation_discovery_service_1 = require("./services/automation-discovery.service");
require("./commands/create-welcome-task.command");
require("./commands/send-email.command");
require("./queries/get-customer.query");
require("./queries/get-order.query");
const EventHandlers = [all_events_handler_1.AllEventsHandler];
const Services = [
    workflow_execution_service_1.WorkflowExecutionService,
    expression_evaluator_service_1.ExpressionEvaluatorService,
    workflow_definitions_loader_service_1.WorkflowDefinitionsLoaderService,
    automation_discovery_service_1.AutomationDiscoveryService,
];
let AutomationModule = class AutomationModule {
};
exports.AutomationModule = AutomationModule;
exports.AutomationModule = AutomationModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        providers: [...Services, ...EventHandlers],
        exports: [...Services],
    })
], AutomationModule);
//# sourceMappingURL=automation.module.js.map