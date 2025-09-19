import { Customer } from './customer.entity';
import { TaskType } from './task-type.entity';
export declare class Task {
    id: number;
    customerId: number;
    customer: Customer;
    taskTypeId: number;
    taskType: TaskType;
    title: string;
    note: string;
    status: string;
    priority: string;
    createdAt: Date;
    updatedAt: Date;
}
