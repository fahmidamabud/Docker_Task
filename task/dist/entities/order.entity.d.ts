import { Customer } from './customer.entity';
export declare class Order {
    id: number;
    customerId: number;
    customer: Customer;
    amount: number;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}
