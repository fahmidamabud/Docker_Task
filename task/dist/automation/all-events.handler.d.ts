import { IEventHandler } from '@nestjs/cqrs';
import { DomainEvent } from './automation.types';
import { WorkflowExecutionService } from './services/workflow-execution.service';
import './events/order-created.event';
import './events/customer-registered.event';
import './events/payment-received.event';
export declare class AllEventsHandler implements IEventHandler<DomainEvent> {
    private readonly workflowExecutionService;
    private readonly logger;
    constructor(workflowExecutionService: WorkflowExecutionService);
    handle(event: DomainEvent): Promise<void>;
}
