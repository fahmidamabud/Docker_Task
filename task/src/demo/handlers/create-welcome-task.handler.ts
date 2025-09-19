import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';
import { CreateWelcomeTaskCommand } from '../../automation/commands/create-welcome-task.command';
import { Task } from '../../entities/task.entity';

@CommandHandler(CreateWelcomeTaskCommand)
export class CreateWelcomeTaskHandler implements ICommandHandler<CreateWelcomeTaskCommand> {
  private readonly logger = new Logger(CreateWelcomeTaskHandler.name);

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async execute(command: CreateWelcomeTaskCommand): Promise<void> {
    this.logger.log(`Creating welcome task for customer ${command.customerId}`);

    const task = this.taskRepository.create({
      customerId: command.customerId,
      title: 'Welcome New Customer',
      note: command.note,
      priority: command.priority,
      status: 'pending',
    });

    await this.taskRepository.save(task);

    this.logger.log(`Successfully created welcome task (ID: ${task.id}) for customer ${command.customerId}`);
  }
}