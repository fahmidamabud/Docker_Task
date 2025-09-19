"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var DemoService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemoService = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const customer_entity_1 = require("../entities/customer.entity");
const order_entity_1 = require("../entities/order.entity");
const task_entity_1 = require("../entities/task.entity");
const task_type_entity_1 = require("../entities/task-type.entity");
const customer_registered_event_1 = require("../automation/events/customer-registered.event");
const payment_received_event_1 = require("../automation/events/payment-received.event");
const seed_service_1 = require("../database/seeds/seed.service");
let DemoService = DemoService_1 = class DemoService {
    constructor(eventBus, seedService, customerRepository, orderRepository, taskRepository, taskTypeRepository) {
        this.eventBus = eventBus;
        this.seedService = seedService;
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
        this.taskRepository = taskRepository;
        this.taskTypeRepository = taskTypeRepository;
        this.logger = new common_1.Logger(DemoService_1.name);
    }
    async initializeDemoData() {
        this.logger.log('Initializing comprehensive demo data...');
        await this.seedService.seedDatabase();
        this.logger.log('Demo data initialized successfully');
    }
    async seedFullDatabase() {
        await this.seedService.seedDatabase();
        const stats = await this.seedService.getDatabaseStats();
        return {
            message: 'Database seeded successfully with sample data',
            stats,
        };
    }
    async simulateCustomerRegistration() {
        this.logger.log('Simulating customer registration...');
        const customer = await this.customerRepository.save({
            name: `Demo Customer ${Date.now()}`,
            email: `demo${Date.now()}@example.com`,
        });
        const event = new customer_registered_event_1.CustomerRegisteredEvent(customer.id, customer.email);
        await this.eventBus.publish(event);
        return {
            customer,
            message: 'Customer registration event published - check logs for automation workflow execution'
        };
    }
    async simulatePaymentReceived(orderId) {
        this.logger.log(`Simulating payment received for order ${orderId}...`);
        const order = await this.orderRepository.findOne({
            where: { id: orderId },
            relations: ['customer'],
        });
        if (!order) {
            throw new Error(`Order ${orderId} not found`);
        }
        order.status = 'paid';
        await this.orderRepository.save(order);
        const event = new payment_received_event_1.PaymentReceivedEvent(order.id, order.customerId, order.amount, 'completed');
        await this.eventBus.publish(event);
        return {
            order,
            message: 'Payment received event published - check logs for automation workflow execution'
        };
    }
    async getAllCustomers() {
        return this.customerRepository.find();
    }
    async getAllOrders() {
        return this.orderRepository.find({ relations: ['customer'] });
    }
    async getAllTasks() {
        return this.taskRepository.find({ relations: ['customer', 'taskType'] });
    }
    async getAllTaskTypes() {
        return this.taskTypeRepository.find();
    }
    async getDemoStats() {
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
};
exports.DemoService = DemoService;
exports.DemoService = DemoService = DemoService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(3, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(4, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(5, (0, typeorm_1.InjectRepository)(task_type_entity_1.TaskType)),
    __metadata("design:paramtypes", [cqrs_1.EventBus,
        seed_service_1.SeedService,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], DemoService);
//# sourceMappingURL=demo.service.js.map