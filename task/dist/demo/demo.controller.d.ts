import { DemoService } from './demo.service';
export declare class DemoController {
    private readonly demoService;
    private readonly logger;
    constructor(demoService: DemoService);
    initializeDemoData(): Promise<{
        message: string;
    }>;
    seedDatabase(): Promise<{
        message: string;
        stats: any;
    }>;
    simulateCustomerRegistration(): Promise<{
        customer: import("../entities/customer.entity").Customer;
        message: string;
    }>;
    simulatePaymentReceived(orderId: string): Promise<{
        order: import("../entities/order.entity").Order;
        message: string;
    }>;
    getAllCustomers(): Promise<import("../entities/customer.entity").Customer[]>;
    getAllOrders(): Promise<import("../entities/order.entity").Order[]>;
    getAllTasks(): Promise<import("../entities/task.entity").Task[]>;
    getAllTaskTypes(): Promise<import("../entities/task-type.entity").TaskType[]>;
    getDemoStats(): Promise<{
        customers: number;
        orders: number;
        tasks: number;
        taskTypes: number;
        pendingTasks: number;
        completedTasks: number;
    }>;
}
