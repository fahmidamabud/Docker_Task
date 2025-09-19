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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { TaskTypesService } from './task-types.service';
import { CreateTaskTypeDto } from './dto/create-task-type.dto';
import { UpdateTaskTypeDto } from './dto/update-task-type.dto';

@ApiTags('Task Types')
@Controller('task-types')
export class TaskTypesController {
  private readonly logger = new Logger(TaskTypesController.name);

  constructor(private readonly taskTypesService: TaskTypesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task type' })
  @ApiResponse({ status: 201, description: 'Task type created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'Task type already exists' })
  async create(@Body(ValidationPipe) createTaskTypeDto: CreateTaskTypeDto) {
    try {
      return await this.taskTypesService.create(createTaskTypeDto);
    } catch (error) {
      this.logger.error('Failed to create task type', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to create task type', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all task types' })
  @ApiResponse({ status: 200, description: 'List of task types' })
  async findAll() {
    try {
      return await this.taskTypesService.findAll();
    } catch (error) {
      this.logger.error('Failed to retrieve task types', error);
      throw new HttpException('Failed to retrieve task types', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a task type by ID' })
  @ApiParam({ name: 'id', description: 'Task type ID' })
  @ApiResponse({ status: 200, description: 'Task type found' })
  @ApiResponse({ status: 404, description: 'Task type not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.taskTypesService.findOne(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve task type ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve task type', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a task type' })
  @ApiParam({ name: 'id', description: 'Task type ID' })
  @ApiResponse({ status: 200, description: 'Task type updated successfully' })
  @ApiResponse({ status: 404, description: 'Task type not found' })
  @ApiResponse({ status: 409, description: 'Name already exists' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateTaskTypeDto: UpdateTaskTypeDto,
  ) {
    try {
      return await this.taskTypesService.update(id, updateTaskTypeDto);
    } catch (error) {
      this.logger.error(`Failed to update task type ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update task type', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a task type' })
  @ApiParam({ name: 'id', description: 'Task type ID' })
  @ApiResponse({ status: 200, description: 'Task type deleted successfully' })
  @ApiResponse({ status: 404, description: 'Task type not found' })
  @ApiResponse({ status: 409, description: 'Cannot delete - has associated tasks' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      await this.taskTypesService.remove(id);
      return { message: `Task type ${id} deleted successfully` };
    } catch (error) {
      this.logger.error(`Failed to delete task type ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to delete task type', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Get task type statistics' })
  @ApiParam({ name: 'id', description: 'Task type ID' })
  @ApiResponse({ status: 200, description: 'Task type statistics' })
  @ApiResponse({ status: 404, description: 'Task type not found' })
  async getStats(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.taskTypesService.getTaskTypeStats(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve task type stats ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve task type statistics', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}