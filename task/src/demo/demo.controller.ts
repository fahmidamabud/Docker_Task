import { Controller, Get, Post, Param, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DemoService } from './demo.service';

@ApiTags('Demo')
@Controller('demo')
export class DemoController {
  private readonly logger = new Logger(DemoController.name);

  constructor(private readonly demoService: DemoService) {}

  @Post('initialize')
  @ApiOperation({ summary: 'Initialize demo data' })
  @ApiResponse({ status: 200, description: 'Demo data initialized successfully' })
  async initializeDemoData() {
    try {
      await this.demoService.initializeDemoData();
      return { message: 'Demo data initialized successfully' };
    } catch (error) {
      this.logger.error('Failed to initialize demo data', error);
      throw new HttpException('Failed to initialize demo data', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('seed')
  @ApiOperation({ summary: 'Seed database with comprehensive sample data' })
  @ApiResponse({ status: 201, description: 'Database seeded successfully with sample data' })
  async seedDatabase() {
    try {
      return await this.demoService.seedFullDatabase();
    } catch (error) {
      this.logger.error('Failed to seed database', error);
      throw new HttpException('Failed to seed database', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('customer-registration')
  @ApiOperation({ summary: 'Simulate customer registration event' })
  @ApiResponse({ status: 201, description: 'Customer registration simulated' })
  async simulateCustomerRegistration() {
    try {
      return await this.demoService.simulateCustomerRegistration();
    } catch (error) {
      this.logger.error('Failed to simulate customer registration', error);
      throw new HttpException('Failed to simulate customer registration', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('payment/:orderId')
  @ApiOperation({ summary: 'Simulate payment received event' })
  @ApiResponse({ status: 200, description: 'Payment simulation completed' })
  async simulatePaymentReceived(@Param('orderId') orderId: string) {
    try {
      const orderIdNum = parseInt(orderId, 10);
      if (isNaN(orderIdNum)) {
        throw new HttpException('Invalid order ID', HttpStatus.BAD_REQUEST);
      }
      return await this.demoService.simulatePaymentReceived(orderIdNum);
    } catch (error) {
      this.logger.error('Failed to simulate payment', error);
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(error.message || 'Failed to simulate payment', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('customers')
  @ApiOperation({ summary: 'Get all customers' })
  @ApiResponse({ status: 200, description: 'List of customers' })
  async getAllCustomers() {
    return this.demoService.getAllCustomers();
  }

  @Get('orders')
  @ApiOperation({ summary: 'Get all orders' })
  @ApiResponse({ status: 200, description: 'List of orders' })
  async getAllOrders() {
    return this.demoService.getAllOrders();
  }

  @Get('tasks')
  @ApiOperation({ summary: 'Get all tasks' })
  @ApiResponse({ status: 200, description: 'List of tasks' })
  async getAllTasks() {
    return this.demoService.getAllTasks();
  }

  @Get('task-types')
  @ApiOperation({ summary: 'Get all task types' })
  @ApiResponse({ status: 200, description: 'List of task types' })
  async getAllTaskTypes() {
    return this.demoService.getAllTaskTypes();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get demo statistics' })
  @ApiResponse({ status: 200, description: 'Demo statistics' })
  async getDemoStats() {
    return this.demoService.getDemoStats();
  }
}