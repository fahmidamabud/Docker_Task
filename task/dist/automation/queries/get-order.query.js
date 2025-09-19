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
var GetOrderQuery_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOrderQuery = void 0;
const automation_decorators_1 = require("../automation.decorators");
const get_order_dto_1 = require("../dto/get-order.dto");
let GetOrderQuery = GetOrderQuery_1 = class GetOrderQuery {
    constructor(orderId) {
        this.orderId = orderId;
    }
    static fromDto(dto) {
        return new GetOrderQuery_1(dto.orderId);
    }
};
exports.GetOrderQuery = GetOrderQuery;
exports.GetOrderQuery = GetOrderQuery = GetOrderQuery_1 = __decorate([
    (0, automation_decorators_1.AutoRegisterQuery)('getOrder', get_order_dto_1.GetOrderDto),
    __metadata("design:paramtypes", [Number])
], GetOrderQuery);
//# sourceMappingURL=get-order.query.js.map