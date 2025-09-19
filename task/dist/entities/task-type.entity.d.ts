import { Task } from './task.entity';
export declare class TaskType {
    id: number;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    tasks?: Task[];
}
