import { DomainEventWithData, EventNames } from '../automation.types';
import { registerEvent } from './event-registry';

export class PaymentReceivedEvent implements DomainEventWithData {
  name = EventNames.PaymentReceived;

  constructor(
    public orderId: number,
    public customerId: number,
    public amount: number,
    public status: string = 'completed'
  ) {}
}

// Auto-register this event
registerEvent(PaymentReceivedEvent);