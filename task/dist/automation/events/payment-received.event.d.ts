import { DomainEventWithData, EventNames } from '../automation.types';
export declare class PaymentReceivedEvent implements DomainEventWithData {
    orderId: number;
    customerId: number;
    amount: number;
    status: string;
    name: EventNames;
    constructor(orderId: number, customerId: number, amount: number, status?: string);
}
