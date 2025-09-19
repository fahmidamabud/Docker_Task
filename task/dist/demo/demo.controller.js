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
var DemoController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemoController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const demo_service_1 = require("./demo.service");
let DemoController = DemoController_1 = class DemoController {
    constructor(demoService) {
        this.demoService = demoService;
        this.logger = new common_1.Logger(DemoController_1.name);
    }
    async initializeDemoData() {
        try {
            await this.demoService.initializeDemoData();
            return { message: 'Demo data initialized successfully' };
        }
        catch (error) {
            this.logger.error('Failed to initialize demo data', error);
            throw new common_1.HttpException('Failed to initialize demo data', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async seedDatabase() {
        try {
            return await this.demoService.seedFullDatabase();
        }
        catch (error) {
            this.logger.error('Failed to seed database', error);
            throw new common_1.HttpException('Failed to seed database', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async simulateCustomerRegistration() {
        try {
            return await this.demoService.simulateCustomerRegistration();
        }
        catch (error) {
            this.logger.error('Failed to simulate customer registration', error);
            throw new common_1.HttpException('Failed to simulate customer registration', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async simulatePaymentReceived(orderId) {
        try {
            const orderIdNum = parseInt(orderId, 10);
            if (isNaN(orderIdNum)) {
                throw new common_1.HttpException('Invalid order ID', common_1.HttpStatus.BAD_REQUEST);
            }
            return await this.demoService.simulatePaymentReceived(orderIdNum);
        }
        catch (error) {
            this.logger.error('Failed to simulate payment', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException(error.message || 'Failed to simulate payment', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getAllCustomers() {
        return this.demoService.getAllCustomers();
    }
    async getAllOrders() {
        return this.demoService.getAllOrders();
    }
    async getAllTasks() {
        return this.demoService.getAllTasks();
    }
    async getAllTaskTypes() {
        return this.demoService.getAllTaskTypes();
    }
    async getDemoStats() {
        return this.demoService.getDemoStats();
    }
};
exports.DemoController = DemoController;
__decorate([
    (0, common_1.Post)('initialize'),
    (0, swagger_1.ApiOperation)({ summary: 'Initialize demo data' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demo data initialized successfully' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "initializeDemoData", null);
__decorate([
    (0, common_1.Post)('seed'),
    (0, swagger_1.ApiOperation)({ summary: 'Seed database with comprehensive sample data' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Database seeded successfully with sample data' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "seedDatabase", null);
__decorate([
    (0, common_1.Post)('customer-registration'),
    (0, swagger_1.ApiOperation)({ summary: 'Simulate customer registration event' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Customer registration simulated' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "simulateCustomerRegistration", null);
__decorate([
    (0, common_1.Post)('payment/:orderId'),
    (0, swagger_1.ApiOperation)({ summary: 'Simulate payment received event' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Payment simulation completed' }),
    __param(0, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "simulatePaymentReceived", null);
__decorate([
    (0, common_1.Get)('customers'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all customers' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of customers' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "getAllCustomers", null);
__decorate([
    (0, common_1.Get)('orders'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all orders' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of orders' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "getAllOrders", null);
__decorate([
    (0, common_1.Get)('tasks'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all tasks' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of tasks' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "getAllTasks", null);
__decorate([
    (0, common_1.Get)('task-types'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all task types' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of task types' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "getAllTaskTypes", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Get demo statistics' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Demo statistics' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DemoController.prototype, "getDemoStats", null);
exports.DemoController = DemoController = DemoController_1 = __decorate([
    (0, swagger_1.ApiTags)('Demo'),
    (0, common_1.Controller)('demo'),
    __metadata("design:paramtypes", [demo_service_1.DemoService])
], DemoController);
//# sourceMappingURL=demo.controller.js.map