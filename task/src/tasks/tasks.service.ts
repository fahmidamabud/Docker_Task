import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { Customer } from '../entities/customer.entity';
import { TaskType } from '../entities/task-type.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(TaskType)
    private readonly taskTypeRepository: Repository<TaskType>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const customer = await this.customerRepository.findOne({
        where: { id: createTaskDto.customerId },
      });

      if (!customer) {
        throw new BadRequestException(`Customer with ID ${createTaskDto.customerId} not found`);
      }

      const taskType = await this.taskTypeRepository.findOne({
        where: { id: createTaskDto.taskTypeId },
      });

      if (!taskType) {
        throw new BadRequestException(`Task type with ID ${createTaskDto.taskTypeId} not found`);
      }

      const task = this.taskRepository.create({
        ...createTaskDto,
        status: createTaskDto.status || 'pending',
        priority: createTaskDto.priority || 'normal',
      });

      const savedTask = await this.taskRepository.save(task);
      
      this.logger.log(`Task created with ID: ${savedTask.id}`);
      return this.findOne(savedTask.id);
    } catch (error) {
      this.logger.error(`Failed to create task: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Task[]> {
    return this.taskRepository.find({
      relations: ['customer', 'taskType'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['customer', 'taskType'],
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);

    Object.assign(task, updateTaskDto);
    const updatedTask = await this.taskRepository.save(task);
    
    this.logger.log(`Task updated with ID: ${updatedTask.id}`);
    return this.findOne(updatedTask.id);
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    await this.taskRepository.remove(task);
    
    this.logger.log(`Task deleted with ID: ${id}`);
  }

  async findByCustomerId(customerId: number): Promise<Task[]> {
    const customer = await this.customerRepository.findOne({
      where: { id: customerId },
    });

    if (!customer) {
      throw new BadRequestException(`Customer with ID ${customerId} not found`);
    }

    return this.taskRepository.find({
      where: { customerId },
      relations: ['customer', 'taskType'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: string): Promise<Task[]> {
    return this.taskRepository.find({
      where: { status },
      relations: ['customer', 'taskType'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByPriority(priority: string): Promise<Task[]> {
    return this.taskRepository.find({
      where: { priority },
      relations: ['customer', 'taskType'],
      order: { createdAt: 'DESC' },
    });
  }

  async getTaskStats(): Promise<{
    total: number;
    pending: number;
    in_progress: number;
    completed: number;
    cancelled: number;
    low: number;
    normal: number;
    high: number;
    urgent: number;
  }> {
    const tasks = await this.taskRepository.find();
    
    const stats = {
      total: tasks.length,
      pending: 0,
      in_progress: 0,
      completed: 0,
      cancelled: 0,
      low: 0,
      normal: 0,
      high: 0,
      urgent: 0,
    };

    tasks.forEach(task => {
      stats[task.status as keyof typeof stats] = (stats[task.status as keyof typeof stats] as number) + 1;
      stats[task.priority as keyof typeof stats] = (stats[task.priority as keyof typeof stats] as number) + 1;
    });

    return stats;
  }

  async markAsCompleted(id: number): Promise<Task> {
    return this.update(id, { status: 'completed' });
  }

  async markAsInProgress(id: number): Promise<Task> {
    return this.update(id, { status: 'in_progress' });
  }

  async setPriority(id: number, priority: 'low' | 'normal' | 'high' | 'urgent'): Promise<Task> {
    return this.update(id, { priority });
  }
}