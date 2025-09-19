import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksController {
    private readonly tasksService;
    private readonly logger;
    constructor(tasksService: TasksService);
    create(createTaskDto: CreateTaskDto): Promise<import("../entities/task.entity").Task>;
    findAll(status?: string, priority?: string, customerId?: string): Promise<import("../entities/task.entity").Task[]>;
    getStats(): Promise<{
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
    findOne(id: number): Promise<import("../entities/task.entity").Task>;
    update(id: number, updateTaskDto: UpdateTaskDto): Promise<import("../entities/task.entity").Task>;
    remove(id: number): Promise<{
        message: string;
    }>;
    markAsCompleted(id: number): Promise<import("../entities/task.entity").Task>;
    markAsInProgress(id: number): Promise<import("../entities/task.entity").Task>;
    setPriority(id: number, priority: 'low' | 'normal' | 'high' | 'urgent'): Promise<import("../entities/task.entity").Task>;
    findByCustomer(customerId: number): Promise<import("../entities/task.entity").Task[]>;
}
