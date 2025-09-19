import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
  HttpStatus,
  Logger,
  ParseIntPipe,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@ApiTags('Tasks')
@Controller('tasks')
export class TasksController {
  private readonly logger = new Logger(TasksController.name);

  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })
  @ApiResponse({ status: 201, description: 'Task created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body(ValidationPipe) createTaskDto: CreateTaskDto) {
    try {
      return await this.tasksService.create(createTaskDto);
    } catch (error) {
      this.logger.error('Failed to create task', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to create task', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks' })
  @ApiResponse({ status: 200, description: 'List of tasks' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by task status' })
  @ApiQuery({ name: 'priority', required: false, description: 'Filter by task priority' })
  @ApiQuery({ name: 'customerId', required: false, description: 'Filter by customer ID' })
  async findAll(
    @Query('status') status?: string,
    @Query('priority') priority?: string,
    @Query('customerId') customerId?: string,
  ) {
    try {
      if (status) {
        return await this.tasksService.findByStatus(status);
      }
      if (priority) {
        return await this.tasksService.findByPriority(priority);
      }
      if (customerId) {
        return await this.tasksService.findByCustomerId(parseInt(customerId, 10));
      }
      return await this.tasksService.findAll();
    } catch (error) {
      this.logger.error('Failed to retrieve tasks', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve tasks', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get task statistics' })
  @ApiResponse({ status: 200, description: 'Task statistics' })
  async getStats() {
    try {
      return await this.tasksService.getTaskStats();
    } catch (error) {
      this.logger.error('Failed to retrieve task stats', error);
      throw new HttpException('Failed to retrieve task statistics', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task by ID' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Task found' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.tasksService.findOne(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve task ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve task', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Task updated successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateTaskDto: UpdateTaskDto,
  ) {
    try {
      return await this.tasksService.update(id, updateTaskDto);
    } catch (error) {
      this.logger.error(`Failed to update task ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update task', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Task deleted successfully' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      await this.tasksService.remove(id);
      return { message: `Task ${id} deleted successfully` };
    } catch (error) {
      this.logger.error(`Failed to delete task ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to delete task', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id/complete')
  @ApiOperation({ summary: 'Mark task as completed' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Task marked as completed' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async markAsCompleted(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.tasksService.markAsCompleted(id);
    } catch (error) {
      this.logger.error(`Failed to mark task ${id} as completed`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to mark task as completed', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id/start')
  @ApiOperation({ summary: 'Mark task as in progress' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiResponse({ status: 200, description: 'Task marked as in progress' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async markAsInProgress(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.tasksService.markAsInProgress(id);
    } catch (error) {
      this.logger.error(`Failed to mark task ${id} as in progress`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to mark task as in progress', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id/priority/:priority')
  @ApiOperation({ summary: 'Set task priority' })
  @ApiParam({ name: 'id', description: 'Task ID' })
  @ApiParam({ name: 'priority', description: 'Priority level', enum: ['low', 'normal', 'high', 'urgent'] })
  @ApiResponse({ status: 200, description: 'Task priority updated' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  async setPriority(
    @Param('id', ParseIntPipe) id: number,
    @Param('priority') priority: 'low' | 'normal' | 'high' | 'urgent',
  ) {
    try {
      return await this.tasksService.setPriority(id, priority);
    } catch (error) {
      this.logger.error(`Failed to set priority for task ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to set task priority', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'Get tasks by customer ID' })
  @ApiParam({ name: 'customerId', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'List of tasks for customer' })
  @ApiResponse({ status: 400, description: 'Customer not found' })
  async findByCustomer(@Param('customerId', ParseIntPipe) customerId: number) {
    try {
      return await this.tasksService.findByCustomerId(customerId);
    } catch (error) {
      this.logger.error(`Failed to retrieve tasks for customer ${customerId}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve tasks for customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}