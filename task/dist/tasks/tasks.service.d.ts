import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { Customer } from '../entities/customer.entity';
import { TaskType } from '../entities/task-type.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private readonly taskRepository;
    private readonly customerRepository;
    private readonly taskTypeRepository;
    private readonly logger;
    constructor(taskRepository: Repository<Task>, customerRepository: Repository<Customer>, taskTypeRepository: Repository<TaskType>);
    create(createTaskDto: CreateTaskDto): Promise<Task>;
    findAll(): Promise<Task[]>;
    findOne(id: number): Promise<Task>;
    update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task>;
    remove(id: number): Promise<void>;
    findByCustomerId(customerId: number): Promise<Task[]>;
    findByStatus(status: string): Promise<Task[]>;
    findByPriority(priority: string): Promise<Task[]>;
    getTaskStats(): Promise<{
        total: number;
        pending: number;
        in_progress: number;
        completed: number;
        cancelled: number;
        low: number;
        normal: number;
        high: number;
        urgent: number;
    }>;
    markAsCompleted(id: number): Promise<Task>;
    markAsInProgress(id: number): Promise<Task>;
    setPriority(id: number, priority: 'low' | 'normal' | 'high' | 'urgent'): Promise<Task>;
}
