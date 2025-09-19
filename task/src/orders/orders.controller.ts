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
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  private readonly logger = new Logger(OrdersController.name);

  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({ status: 201, description: 'Order created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body(ValidationPipe) createOrderDto: CreateOrderDto) {
    try {
      return await this.ordersService.create(createOrderDto);
    } catch (error) {
      this.logger.error('Failed to create order', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to create order', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all orders' })
  @ApiResponse({ status: 200, description: 'List of orders' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by order status' })
  @ApiQuery({ name: 'customerId', required: false, description: 'Filter by customer ID' })
  async findAll(
    @Query('status') status?: string,
    @Query('customerId') customerId?: string,
  ) {
    try {
      if (status) {
        return await this.ordersService.findByStatus(status);
      }
      if (customerId) {
        return await this.ordersService.findByCustomerId(parseInt(customerId, 10));
      }
      return await this.ordersService.findAll();
    } catch (error) {
      this.logger.error('Failed to retrieve orders', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve orders', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get order statistics' })
  @ApiResponse({ status: 200, description: 'Order statistics' })
  async getStats() {
    try {
      return await this.ordersService.getOrderStats();
    } catch (error) {
      this.logger.error('Failed to retrieve order stats', error);
      throw new HttpException('Failed to retrieve order statistics', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by ID' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ status: 200, description: 'Order found' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      return await this.ordersService.findOne(id);
    } catch (error) {
      this.logger.error(`Failed to retrieve order ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve order', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an order' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ status: 200, description: 'Order updated successfully' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateOrderDto: UpdateOrderDto,
  ) {
    try {
      return await this.ordersService.update(id, updateOrderDto);
    } catch (error) {
      this.logger.error(`Failed to update order ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update order', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an order' })
  @ApiParam({ name: 'id', description: 'Order ID' })
  @ApiResponse({ status: 200, description: 'Order deleted successfully' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      await this.ordersService.remove(id);
      return { message: `Order ${id} deleted successfully` };
    } catch (error) {
      this.logger.error(`Failed to delete order ${id}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to delete order', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('customer/:customerId')
  @ApiOperation({ summary: 'Get orders by customer ID' })
  @ApiParam({ name: 'customerId', description: 'Customer ID' })
  @ApiResponse({ status: 200, description: 'List of orders for customer' })
  @ApiResponse({ status: 400, description: 'Customer not found' })
  async findByCustomer(@Param('customerId', ParseIntPipe) customerId: number) {
    try {
      return await this.ordersService.findByCustomerId(customerId);
    } catch (error) {
      this.logger.error(`Failed to retrieve orders for customer ${customerId}`, error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to retrieve orders for customer', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}