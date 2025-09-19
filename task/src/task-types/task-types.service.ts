import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskType } from '../entities/task-type.entity';
import { CreateTaskTypeDto } from './dto/create-task-type.dto';
import { UpdateTaskTypeDto } from './dto/update-task-type.dto';

@Injectable()
export class TaskTypesService {
  private readonly logger = new Logger(TaskTypesService.name);

  constructor(
    @InjectRepository(TaskType)
    private readonly taskTypeRepository: Repository<TaskType>,
  ) {}

  async create(createTaskTypeDto: CreateTaskTypeDto): Promise<TaskType> {
    try {
      const existingTaskType = await this.taskTypeRepository.findOne({
        where: { name: createTaskTypeDto.name },
      });

      if (existingTaskType) {
        throw new ConflictException(`Task type with name ${createTaskTypeDto.name} already exists`);
      }

      const taskType = this.taskTypeRepository.create(createTaskTypeDto);
      const savedTaskType = await this.taskTypeRepository.save(taskType);
      
      this.logger.log(`Task type created with ID: ${savedTaskType.id}`);
      return savedTaskType;
    } catch (error) {
      this.logger.error(`Failed to create task type: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<TaskType[]> {
    return this.taskTypeRepository.find({
      relations: ['tasks'],
      order: { createdAt: 'ASC' },
    });
  }

  async findOne(id: number): Promise<TaskType> {
    const taskType = await this.taskTypeRepository.findOne({
      where: { id },
      relations: ['tasks'],
    });

    if (!taskType) {
      throw new NotFoundException(`Task type with ID ${id} not found`);
    }

    return taskType;
  }

  async update(id: number, updateTaskTypeDto: UpdateTaskTypeDto): Promise<TaskType> {
    const taskType = await this.findOne(id);

    if (updateTaskTypeDto.name && updateTaskTypeDto.name !== taskType.name) {
      const existingTaskType = await this.taskTypeRepository.findOne({
        where: { name: updateTaskTypeDto.name },
      });

      if (existingTaskType) {
        throw new ConflictException(`Task type with name ${updateTaskTypeDto.name} already exists`);
      }
    }

    Object.assign(taskType, updateTaskTypeDto);
    const updatedTaskType = await this.taskTypeRepository.save(taskType);
    
    this.logger.log(`Task type updated with ID: ${updatedTaskType.id}`);
    return updatedTaskType;
  }

  async remove(id: number): Promise<void> {
    const taskType = await this.findOne(id);
    
    if (taskType.tasks && taskType.tasks.length > 0) {
      throw new ConflictException(`Cannot delete task type ${taskType.name} as it has associated tasks`);
    }

    await this.taskTypeRepository.remove(taskType);
    
    this.logger.log(`Task type deleted with ID: ${id}`);
  }

  async findByName(name: string): Promise<TaskType | null> {
    return this.taskTypeRepository.findOne({
      where: { name },
    });
  }

  async getTaskTypeStats(id: number): Promise<{
    totalTasks: number;
    pendingTasks: number;
    completedTasks: number;
    inProgressTasks: number;
  }> {
    const taskType = await this.taskTypeRepository.findOne({
      where: { id },
      relations: ['tasks'],
    });

    if (!taskType) {
      throw new NotFoundException(`Task type with ID ${id} not found`);
    }

    const totalTasks = taskType.tasks?.length || 0;
    const pendingTasks = taskType.tasks?.filter(task => task.status === 'pending').length || 0;
    const completedTasks = taskType.tasks?.filter(task => task.status === 'completed').length || 0;
    const inProgressTasks = taskType.tasks?.filter(task => task.status === 'in_progress').length || 0;

    return {
      totalTasks,
      pendingTasks,
      completedTasks,
      inProgressTasks,
    };
  }
}