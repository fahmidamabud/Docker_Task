import { Injectable, Logger } from '@nestjs/common';
import { EventBus } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from '../entities/customer.entity';
import { Order } from '../entities/order.entity';
import { Task } from '../entities/task.entity';
import { TaskType } from '../entities/task-type.entity';
import { OrderCreatedEvent } from '../automation/events/order-created.event';
import { CustomerRegisteredEvent } from '../automation/events/customer-registered.event';
import { PaymentReceivedEvent } from '../automation/events/payment-received.event';
import { SeedService } from '../database/seeds/seed.service';

@Injectable()
export class DemoService {
  private readonly logger = new Logger(DemoService.name);

  constructor(
    private readonly eventBus: EventBus,
    private readonly seedService: SeedService,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskType)
    private readonly taskTypeRepository: Repository<TaskType>,
  ) {}

  async initializeDemoData(): Promise<void> {
    this.logger.log('Initializing comprehensive demo data...');
    await this.seedService.seedDatabase();
    this.logger.log('Demo data initialized successfully');
  }

  async seedFullDatabase(): Promise<{ message: string; stats: any }> {
    await this.seedService.seedDatabase();
    const stats = await this.seedService.getDatabaseStats();
    
    return {
      message: 'Database seeded successfully with sample data',
      stats,
    };
  }

  async simulateCustomerRegistration(): Promise<{ customer: Customer; message: string }> {
    this.logger.log('Simulating customer registration...');

    const customer = await this.customerRepository.save({
      name: `Demo Customer ${Date.now()}`,
      email: `demo${Date.now()}@example.com`,
    });

    // Publish event to trigger automation workflow
    const event = new CustomerRegisteredEvent(customer.id, customer.email);
    await this.eventBus.publish(event);

    return {
      customer,
      message: 'Customer registration event published - check logs for automation workflow execution'
    };
  }

  async simulatePaymentReceived(orderId: number): Promise<{ order: Order; message: string }> {
    this.logger.log(`Simulating payment received for order ${orderId}...`);

    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: ['customer'],
    });

    if (!order) {
      throw new Error(`Order ${orderId} not found`);
    }

    // Update order status
    order.status = 'paid';
    await this.orderRepository.save(order);

    // Publish event to trigger automation workflow
    const event = new PaymentReceivedEvent(order.id, order.customerId, order.amount, 'completed');
    await this.eventBus.publish(event);

    return {
      order,
      message: 'Payment received event published - check logs for automation workflow execution'
    };
  }

  async getAllCustomers(): Promise<Customer[]> {
    return this.customerRepository.find();
  }

  async getAllOrders(): Promise<Order[]> {
    return this.orderRepository.find({ relations: ['customer'] });
  }

  async getAllTasks(): Promise<Task[]> {
    return this.taskRepository.find({ relations: ['customer', 'taskType'] });
  }

  async getAllTaskTypes(): Promise<TaskType[]> {
    return this.taskTypeRepository.find();
  }

  async getDemoStats(): Promise<{
    customers: number;
    orders: number;
    tasks: number;
    taskTypes: number;
    pendingTasks: number;
    completedTasks: number;
  }> {
    const [customerCount, orderCount, taskCount, taskTypeCount, pendingTaskCount, completedTaskCount] = await Promise.all([
      this.customerRepository.count(),
      this.orderRepository.count(),
      this.taskRepository.count(),
      this.taskTypeRepository.count(),
      this.taskRepository.count({ where: { status: 'pending' } }),
      this.taskRepository.count({ where: { status: 'completed' } }),
    ]);

    return {
      customers: customerCount,
      orders: orderCount,
      tasks: taskCount,
      taskTypes: taskTypeCount,
      pendingTasks: pendingTaskCount,
      completedTasks: completedTaskCount,
    };
  }
}