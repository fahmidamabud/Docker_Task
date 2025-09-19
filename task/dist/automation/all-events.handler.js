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
var AllEventsHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllEventsHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const workflow_execution_service_1 = require("./services/workflow-execution.service");
const event_registry_1 = require("./events/event-registry");
require("./events/order-created.event");
require("./events/customer-registered.event");
require("./events/payment-received.event");
let AllEventsHandler = AllEventsHandler_1 = class AllEventsHandler {
    constructor(workflowExecutionService) {
        this.workflowExecutionService = workflowExecutionService;
        this.logger = new common_1.Logger(AllEventsHandler_1.name);
    }
    async handle(event) {
        this.logger.debug(`Executing automation for ${event.name}`);
        const eventName = event.name;
        this.logger.log(`Executing automation for event: ${eventName}`);
        try {
            await this.workflowExecutionService.executeWorkflowsForEvent(event);
            this.logger.log(`Successfully executed workflows for event: ${eventName}`);
        }
        catch (error) {
            this.logger.error(`Failed to execute workflows for event: ${eventName}`, error);
            throw error;
        }
    }
};
exports.AllEventsHandler = AllEventsHandler;
exports.AllEventsHandler = AllEventsHandler = AllEventsHandler_1 = __decorate([
    (0, cqrs_1.EventsHandler)(...(0, event_registry_1.getAllRegisteredEvents)()),
    __metadata("design:paramtypes", [workflow_execution_service_1.WorkflowExecutionService])
], AllEventsHandler);
//# sourceMappingURL=all-events.handler.js.map