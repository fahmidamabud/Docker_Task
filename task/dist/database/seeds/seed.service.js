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
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const customer_entity_1 = require("../../entities/customer.entity");
const order_entity_1 = require("../../entities/order.entity");
const task_entity_1 = require("../../entities/task.entity");
const task_type_entity_1 = require("../../entities/task-type.entity");
let SeedService = SeedService_1 = class SeedService {
    constructor(customerRepository, orderRepository, taskRepository, taskTypeRepository) {
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
        this.taskRepository = taskRepository;
        this.taskTypeRepository = taskTypeRepository;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async seedDatabase() {
        this.logger.log('Starting database seeding...');
        try {
            await this.clearDatabase();
            const taskTypes = await this.seedTaskTypes();
            const customers = await this.seedCustomers();
            const orders = await this.seedOrders(customers);
            const tasks = await this.seedTasks(customers, taskTypes);
            this.logger.log('Database seeding completed successfully!');
            this.logger.log(`Created: ${taskTypes.length} task types, ${customers.length} customers, ${orders.length} orders, ${tasks.length} tasks`);
        }
        catch (error) {
            this.logger.error('Database seeding failed:', error);
            throw error;
        }
    }
    async clearDatabase() {
        this.logger.log('Clearing existing data...');
        await this.taskRepository.delete({});
        await this.orderRepository.delete({});
        await this.customerRepository.delete({});
        await this.taskTypeRepository.delete({});
    }
    async seedTaskTypes() {
        this.logger.log('Seeding task types...');
        const taskTypesData = [
            { name: 'Welcome Task' },
            { name: 'Follow-up Call' },
            { name: 'Email Campaign' },
            { name: 'Order Processing' },
            { name: 'Customer Support' },
            { name: 'Invoice Review' },
            { name: 'Payment Reminder' },
            { name: 'Feedback Collection' },
            { name: 'Account Setup' },
            { name: 'Product Demo' },
        ];
        const taskTypes = this.taskTypeRepository.create(taskTypesData);
        return await this.taskTypeRepository.save(taskTypes);
    }
    async seedCustomers() {
        this.logger.log('Seeding customers...');
        const customersData = [
            { name: 'John Doe', email: 'john.doe@example.com' },
            { name: 'Jane Smith', email: 'jane.smith@example.com' },
            { name: 'Bob Johnson', email: 'bob.johnson@example.com' },
            { name: 'Alice Wilson', email: 'alice.wilson@example.com' },
            { name: 'Charlie Brown', email: 'charlie.brown@example.com' },
            { name: 'Diana Prince', email: 'diana.prince@example.com' },
            { name: 'Edward Norton', email: 'edward.norton@example.com' },
            { name: 'Fiona Green', email: 'fiona.green@example.com' },
            { name: 'George Miller', email: 'george.miller@example.com' },
            { name: 'Helen Davis', email: 'helen.davis@example.com' },
            { name: 'Ian Thompson', email: 'ian.thompson@example.com' },
            { name: 'Julia Roberts', email: 'julia.roberts@example.com' },
            { name: 'Kevin Hart', email: 'kevin.hart@example.com' },
            { name: 'Laura Palmer', email: 'laura.palmer@example.com' },
            { name: 'Michael Scott', email: 'michael.scott@example.com' },
        ];
        const customers = this.customerRepository.create(customersData);
        return await this.customerRepository.save(customers);
    }
    async seedOrders(customers) {
        this.logger.log('Seeding orders...');
        const orderStatuses = ['pending', 'processing', 'paid', 'completed', 'cancelled'];
        const ordersData = [];
        for (let i = 0; i < 25; i++) {
            const customer = customers[Math.floor(Math.random() * customers.length)];
            const amount = parseFloat((Math.random() * 2000 + 50).toFixed(2));
            const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
            ordersData.push({
                customerId: customer.id,
                amount,
                status,
            });
        }
        const orders = this.orderRepository.create(ordersData);
        return await this.orderRepository.save(orders);
    }
    async seedTasks(customers, taskTypes) {
        this.logger.log('Seeding tasks...');
        const taskStatuses = ['pending', 'in_progress', 'completed', 'cancelled'];
        const taskPriorities = ['low', 'normal', 'high', 'urgent'];
        const taskTemplates = [
            { title: 'Send welcome email', note: 'Welcome new customer and provide account setup information' },
            { title: 'Schedule follow-up call', note: 'Call customer within 24 hours to ensure satisfaction' },
            { title: 'Process order payment', note: 'Verify payment details and process the transaction' },
            { title: 'Update customer profile', note: 'Add additional information gathered during onboarding' },
            { title: 'Send product catalog', note: 'Email customer with latest product offerings' },
            { title: 'Review account status', note: 'Check customer account for any issues or updates needed' },
            { title: 'Prepare invoice', note: 'Generate and send invoice for completed services' },
            { title: 'Collect feedback', note: 'Send feedback survey to gather customer opinions' },
            { title: 'Technical support', note: 'Provide technical assistance for product setup' },
            { title: 'Account verification', note: 'Verify customer identity and account information' },
            { title: 'Order fulfillment', note: 'Process and ship customer order' },
            { title: 'Payment reminder', note: 'Send reminder for outstanding payment' },
            { title: 'Product demonstration', note: 'Schedule and conduct product demo session' },
            { title: 'Contract renewal', note: 'Discuss contract renewal options with customer' },
            { title: 'Issue resolution', note: 'Address and resolve customer reported issues' },
        ];
        const tasksData = [];
        for (let i = 0; i < 40; i++) {
            const customer = customers[Math.floor(Math.random() * customers.length)];
            const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
            const template = taskTemplates[Math.floor(Math.random() * taskTemplates.length)];
            const status = taskStatuses[Math.floor(Math.random() * taskStatuses.length)];
            const priority = taskPriorities[Math.floor(Math.random() * taskPriorities.length)];
            tasksData.push({
                customerId: customer.id,
                taskTypeId: taskType.id,
                title: template.title,
                note: template.note,
                status,
                priority,
            });
        }
        const tasks = this.taskRepository.create(tasksData);
        return await this.taskRepository.save(tasks);
    }
    async getDatabaseStats() {
        const [customerCount, orderCount, taskCount, taskTypeCount] = await Promise.all([
            this.customerRepository.count(),
            this.orderRepository.count(),
            this.taskRepository.count(),
            this.taskTypeRepository.count(),
        ]);
        return {
            customers: customerCount,
            orders: orderCount,
            tasks: taskCount,
            taskTypes: taskTypeCount,
        };
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(2, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(3, (0, typeorm_1.InjectRepository)(task_type_entity_1.TaskType)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map