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
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@ApiTags('Customers')
@Controller('customers')
export class CustomersController {
  private readonly logger = new Logger(CustomersController.name);

  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new customer' })
  @ApiResponse({ status: 201, description: 'Customer created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'Customer already exists' })
  async create(@Body(ValidationPipe) createCustomerDto: CreateCustomerDto) {
    try {
      return await this.customersService.create(createCustomerDto);
    } catch (error) {
      this.logger.error('Failed to create customer', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to create customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all customers' })
  @ApiResponse({ status: 200, description: 'List of customers' })
  async findAll() {
    try {
      return await this.customersService.findAll();
    } catch (error) {
      this.logger.error('Failed to retrieve customers', error);
      throw new HttpException('Failed to retrieve customers', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a customer by ID' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'Customer found' })
  @ApiResponse({ status: 404, description: 'Customer not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.customersService.findOne(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve customer ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a customer' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'Customer updated successfully' })
  @ApiResponse({ status: 404, description: 'Customer not found' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateCustomerDto: UpdateCustomerDto,
  ) {
    try {
      return await this.customersService.update(id, updateCustomerDto);
    } catch (error) {
      this.logger.error(`Failed to update customer ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a customer' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'Customer deleted successfully' })
  @ApiResponse({ status: 404, description: 'Customer not found' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      await this.customersService.remove(id);
      return { message: `Customer ${id} deleted successfully` };
    } catch (error) {
      this.logger.error(`Failed to delete customer ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to delete customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Get customer statistics' })
  @ApiParam({ name: 'id', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'Customer statistics' })
  @ApiResponse({ status: 404, description: 'Customer not found' })
  async getStats(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.customersService.getCustomerStats(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve customer stats ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve customer statistics', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}