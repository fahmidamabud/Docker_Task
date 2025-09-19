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
var CustomersService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const customer_entity_1 = require("../entities/customer.entity");
let CustomersService = CustomersService_1 = class CustomersService {
    constructor(customerRepository) {
        this.customerRepository = customerRepository;
        this.logger = new common_1.Logger(CustomersService_1.name);
    }
    async create(createCustomerDto) {
        try {
            const existingCustomer = await this.customerRepository.findOne({
                where: { email: createCustomerDto.email },
            });
            if (existingCustomer) {
                throw new common_1.ConflictException(`Customer with email ${createCustomerDto.email} already exists`);
            }
            const customer = this.customerRepository.create(createCustomerDto);
            const savedCustomer = await this.customerRepository.save(customer);
            this.logger.log(`Customer created with ID: ${savedCustomer.id}`);
            return savedCustomer;
        }
        catch (error) {
            this.logger.error(`Failed to create customer: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        return this.customerRepository.find({
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const customer = await this.customerRepository.findOne({
            where: { id },
            relations: ['orders', 'tasks'],
        });
        if (!customer) {
            throw new common_1.NotFoundException(`Customer with ID ${id} not found`);
        }
        return customer;
    }
    async update(id, updateCustomerDto) {
        const customer = await this.findOne(id);
        if (updateCustomerDto.email && updateCustomerDto.email !== customer.email) {
            const existingCustomer = await this.customerRepository.findOne({
                where: { email: updateCustomerDto.email },
            });
            if (existingCustomer) {
                throw new common_1.ConflictException(`Customer with email ${updateCustomerDto.email} already exists`);
            }
        }
        Object.assign(customer, updateCustomerDto);
        const updatedCustomer = await this.customerRepository.save(customer);
        this.logger.log(`Customer updated with ID: ${updatedCustomer.id}`);
        return updatedCustomer;
    }
    async remove(id) {
        const customer = await this.findOne(id);
        await this.customerRepository.remove(customer);
        this.logger.log(`Customer deleted with ID: ${id}`);
    }
    async findByEmail(email) {
        return this.customerRepository.findOne({
            where: { email },
        });
    }
    async getCustomerStats(id) {
        const customer = await this.customerRepository.findOne({
            where: { id },
            relations: ['orders', 'tasks'],
        });
        if (!customer) {
            throw new common_1.NotFoundException(`Customer with ID ${id} not found`);
        }
        const totalOrders = customer.orders?.length || 0;
        const totalTasks = customer.tasks?.length || 0;
        const completedTasks = customer.tasks?.filter(task => task.status === 'completed').length || 0;
        const pendingTasks = customer.tasks?.filter(task => task.status === 'pending').length || 0;
        return {
            totalOrders,
            totalTasks,
            completedTasks,
            pendingTasks,
        };
    }
};
exports.CustomersService = CustomersService;
exports.CustomersService = CustomersService = CustomersService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CustomersService);
//# sourceMappingURL=customers.service.js.map