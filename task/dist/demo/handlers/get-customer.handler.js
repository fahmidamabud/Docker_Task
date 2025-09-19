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
var GetCustomerHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCustomerHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const common_1 = require("@nestjs/common");
const get_customer_query_1 = require("../../automation/queries/get-customer.query");
const customer_entity_1 = require("../../entities/customer.entity");
let GetCustomerHandler = GetCustomerHandler_1 = class GetCustomerHandler {
    constructor(customerRepository) {
        this.customerRepository = customerRepository;
        this.logger = new common_1.Logger(GetCustomerHandler_1.name);
    }
    async execute(query) {
        this.logger.log(`Fetching customer ${query.customerId}`);
        const customer = await this.customerRepository.findOne({
            where: { id: query.customerId },
        });
        if (!customer) {
            this.logger.warn(`Customer ${query.customerId} not found`);
            return null;
        }
        this.logger.log(`Successfully fetched customer ${customer.name} (${customer.email})`);
        return customer;
    }
};
exports.GetCustomerHandler = GetCustomerHandler;
exports.GetCustomerHandler = GetCustomerHandler = GetCustomerHandler_1 = __decorate([
    (0, cqrs_1.QueryHandler)(get_customer_query_1.GetCustomerQuery),
    __param(0, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GetCustomerHandler);
//# sourceMappingURL=get-customer.handler.js.map