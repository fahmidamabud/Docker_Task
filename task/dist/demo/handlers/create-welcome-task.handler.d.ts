import { ICommandHandler } from '@nestjs/cqrs';
import { Repository } from 'typeorm';
import { CreateWelcomeTaskCommand } from '../../automation/commands/create-welcome-task.command';
import { Task } from '../../entities/task.entity';
export declare class CreateWelcomeTaskHandler implements ICommandHandler<CreateWelcomeTaskCommand> {
    private readonly taskRepository;
    private readonly logger;
    constructor(taskRepository: Repository<Task>);
    execute(command: CreateWelcomeTaskCommand): Promise<void>;
}
