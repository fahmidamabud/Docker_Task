import { Repository } from 'typeorm';
import { Customer } from '../../entities/customer.entity';
import { Order } from '../../entities/order.entity';
import { Task } from '../../entities/task.entity';
import { TaskType } from '../../entities/task-type.entity';
export declare class SeedService {
    private readonly customerRepository;
    private readonly orderRepository;
    private readonly taskRepository;
    private readonly taskTypeRepository;
    private readonly logger;
    constructor(customerRepository: Repository<Customer>, orderRepository: Repository<Order>, taskRepository: Repository<Task>, taskTypeRepository: Repository<TaskType>);
    seedDatabase(): Promise<void>;
    private clearDatabase;
    private seedTaskTypes;
    private seedCustomers;
    private seedOrders;
    private seedTasks;
    getDatabaseStats(): Promise<{
        customers: number;
        orders: number;
        tasks: number;
        taskTypes: number;
    }>;
}
