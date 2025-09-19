import { DomainEventWithData, EventNames } from '../automation.types';
export declare class CustomerRegisteredEvent implements DomainEventWithData {
    customerId: number;
    email: string;
    userId?: number;
    name: EventNames;
    constructor(customerId: number, email: string, userId?: number);
}
