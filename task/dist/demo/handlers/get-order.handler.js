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
var GetOrderHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOrderHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const common_1 = require("@nestjs/common");
const get_order_query_1 = require("../../automation/queries/get-order.query");
const order_entity_1 = require("../../entities/order.entity");
let GetOrderHandler = GetOrderHandler_1 = class GetOrderHandler {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
        this.logger = new common_1.Logger(GetOrderHandler_1.name);
    }
    async execute(query) {
        this.logger.log(`Fetching order ${query.orderId}`);
        const order = await this.orderRepository.findOne({
            where: { id: query.orderId },
            relations: ['customer'],
        });
        if (!order) {
            this.logger.warn(`Order ${query.orderId} not found`);
            return null;
        }
        this.logger.log(`Successfully fetched order ${order.id} (amount: $${order.amount})`);
        return order;
    }
};
exports.GetOrderHandler = GetOrderHandler;
exports.GetOrderHandler = GetOrderHandler = GetOrderHandler_1 = __decorate([
    (0, cqrs_1.QueryHandler)(get_order_query_1.GetOrderQuery),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], GetOrderHandler);
//# sourceMappingURL=get-order.handler.js.map