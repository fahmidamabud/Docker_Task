import { Repository } from 'typeorm';
import { TaskType } from '../entities/task-type.entity';
import { CreateTaskTypeDto } from './dto/create-task-type.dto';
import { UpdateTaskTypeDto } from './dto/update-task-type.dto';
export declare class TaskTypesService {
    private readonly taskTypeRepository;
    private readonly logger;
    constructor(taskTypeRepository: Repository<TaskType>);
    create(createTaskTypeDto: CreateTaskTypeDto): Promise<TaskType>;
    findAll(): Promise<TaskType[]>;
    findOne(id: number): Promise<TaskType>;
    update(id: number, updateTaskTypeDto: UpdateTaskTypeDto): Promise<TaskType>;
    remove(id: number): Promise<void>;
    findByName(name: string): Promise<TaskType | null>;
    getTaskTypeStats(id: number): Promise<{
        totalTasks: number;
        pendingTasks: number;
        completedTasks: number;
        inProgressTasks: number;
    }>;
}
