import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { DomainEvent } from './automation.types';
import { WorkflowExecutionService } from './services/workflow-execution.service';
import { getAllRegisteredEvents } from './events/event-registry';

// Import all events to ensure they are registered
import './events/order-created.event';
import './events/customer-registered.event';
import './events/payment-received.event';

// Automatically register all domain events
@EventsHandler(...getAllRegisteredEvents())
export class AllEventsHandler implements IEventHandler<DomainEvent> {
  private readonly logger = new Logger(AllEventsHandler.name);

  constructor(private readonly workflowExecutionService: WorkflowExecutionService) {}

  async handle(event: DomainEvent): Promise<void> {
    this.logger.debug(`Executing automation for ${event.name}`);
    const eventName = event.name;
    this.logger.log(`Executing automation for event: ${eventName}`);

    try {
      await this.workflowExecutionService.executeWorkflowsForEvent(event);
      this.logger.log(`Successfully executed workflows for event: ${eventName}`);
    } catch (error) {
      this.logger.error(`Failed to execute workflows for event: ${eventName}`, error);
      throw error;
    }
  }
}