import { DomainEventWithData, EventNames } from '../automation.types'

export class OrderCreatedEvent implements DomainEventWithData {
  name = EventNames.OrderCreated;

  constructor(
    public orderId: number,
    public customerId: number,
    public amount: number,
    public status: string = 'pending'
  ) {}
}

