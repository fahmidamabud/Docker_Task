import { DomainEventWithData, EventNames } from '../automation.types';
import { registerEvent } from './event-registry';

export class CustomerRegisteredEvent implements DomainEventWithData {
  name = EventNames.CustomerRegistered;

  constructor(
    public customerId: number,
    public email: string,
    public userId?: number
  ) {}
}

// Auto-register this event
registerEvent(CustomerRegisteredEvent);