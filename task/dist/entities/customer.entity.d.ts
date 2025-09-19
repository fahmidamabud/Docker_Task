import { Order } from './order.entity';
import { Task } from './task.entity';
export declare class Customer {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    orders?: Order[];
    tasks?: Task[];
}
