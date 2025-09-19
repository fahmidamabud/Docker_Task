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
var OrdersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("../entities/order.entity");
const customer_entity_1 = require("../entities/customer.entity");
let OrdersService = OrdersService_1 = class OrdersService {
    constructor(orderRepository, customerRepository) {
        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
        this.logger = new common_1.Logger(OrdersService_1.name);
    }
    async create(createOrderDto) {
        try {
            const customer = await this.customerRepository.findOne({
                where: { id: createOrderDto.customerId },
            });
            if (!customer) {
                throw new common_1.BadRequestException(`Customer with ID ${createOrderDto.customerId} not found`);
            }
            const order = this.orderRepository.create({
                ...createOrderDto,
                status: createOrderDto.status || 'pending',
            });
            const savedOrder = await this.orderRepository.save(order);
            this.logger.log(`Order created with ID: ${savedOrder.id}`);
            return this.findOne(savedOrder.id);
        }
        catch (error) {
            this.logger.error(`Failed to create order: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        return this.orderRepository.find({
            relations: ['customer'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.orderRepository.findOne({
            where: { id },
            relations: ['customer'],
        });
        if (!order) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }
    async update(id, updateOrderDto) {
        const order = await this.findOne(id);
        Object.assign(order, updateOrderDto);
        const updatedOrder = await this.orderRepository.save(order);
        this.logger.log(`Order updated with ID: ${updatedOrder.id}`);
        return this.findOne(updatedOrder.id);
    }
    async remove(id) {
        const order = await this.findOne(id);
        await this.orderRepository.remove(order);
        this.logger.log(`Order deleted with ID: ${id}`);
    }
    async findByCustomerId(customerId) {
        const customer = await this.customerRepository.findOne({
            where: { id: customerId },
        });
        if (!customer) {
            throw new common_1.BadRequestException(`Customer with ID ${customerId} not found`);
        }
        return this.orderRepository.find({
            where: { customerId },
            relations: ['customer'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByStatus(status) {
        return this.orderRepository.find({
            where: { status },
            relations: ['customer'],
            order: { createdAt: 'DESC' },
        });
    }
    async getOrderStats() {
        const [orders, total] = await this.orderRepository.findAndCount();
        const stats = {
            total,
            pending: 0,
            processing: 0,
            paid: 0,
            completed: 0,
            cancelled: 0,
            totalAmount: 0,
        };
        orders.forEach(order => {
            stats[order.status] = stats[order.status] + 1;
            stats.totalAmount += Number(order.amount);
        });
        return stats;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = OrdersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map