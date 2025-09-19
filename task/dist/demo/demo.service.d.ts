import { EventBus } from '@nestjs/cqrs';
import { Repository } from 'typeorm';
import { Customer } from '../entities/customer.entity';
import { Order } from '../entities/order.entity';
import { Task } from '../entities/task.entity';
import { TaskType } from '../entities/task-type.entity';
import { SeedService } from '../database/seeds/seed.service';
export declare class DemoService {
    private readonly eventBus;
    private readonly seedService;
    private readonly customerRepository;
    private readonly orderRepository;
    private readonly taskRepository;
    private readonly taskTypeRepository;
    private readonly logger;
    constructor(eventBus: EventBus, seedService: SeedService, customerRepository: Repository<Customer>, orderRepository: Repository<Order>, taskRepository: Repository<Task>, taskTypeRepository: Repository<TaskType>);
    initializeDemoData(): Promise<void>;
    seedFullDatabase(): Promise<{
        message: string;
        stats: any;
    }>;
    simulateCustomerRegistration(): Promise<{
        customer: Customer;
        message: string;
    }>;
    simulatePaymentReceived(orderId: number): Promise<{
        order: Order;
        message: string;
    }>;
    getAllCustomers(): Promise<Customer[]>;
    getAllOrders(): Promise<Order[]>;
    getAllTasks(): Promise<Task[]>;
    getAllTaskTypes(): Promise<TaskType[]>;
    getDemoStats(): Promise<{
        customers: number;
        orders: number;
        tasks: number;
        taskTypes: number;
        pendingTasks: number;
        completedTasks: number;
    }>;
}
