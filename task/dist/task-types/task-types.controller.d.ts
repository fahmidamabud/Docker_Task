import { TaskTypesService } from './task-types.service';
import { CreateTaskTypeDto } from './dto/create-task-type.dto';
import { UpdateTaskTypeDto } from './dto/update-task-type.dto';
export declare class TaskTypesController {
    private readonly taskTypesService;
    private readonly logger;
    constructor(taskTypesService: TaskTypesService);
    create(createTaskTypeDto: CreateTaskTypeDto): Promise<import("../entities/task-type.entity").TaskType>;
    findAll(): Promise<import("../entities/task-type.entity").TaskType[]>;
    findOne(id: number): Promise<import("../entities/task-type.entity").TaskType>;
    update(id: number, updateTaskTypeDto: UpdateTaskTypeDto): Promise<import("../entities/task-type.entity").TaskType>;
    remove(id: number): Promise<{
        message: string;
    }>;
    getStats(id: number): Promise<{
        totalTasks: number;
        pendingTasks: number;
        completedTasks: number;
        inProgressTasks: number;
    }>;
}
