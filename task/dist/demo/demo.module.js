"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const cqrs_1 = require("@nestjs/cqrs");
const demo_controller_1 = require("./demo.controller");
const demo_service_1 = require("./demo.service");
const customer_entity_1 = require("../entities/customer.entity");
const order_entity_1 = require("../entities/order.entity");
const task_entity_1 = require("../entities/task.entity");
const task_type_entity_1 = require("../entities/task-type.entity");
const seed_module_1 = require("../database/seeds/seed.module");
const create_welcome_task_handler_1 = require("./handlers/create-welcome-task.handler");
const send_email_handler_1 = require("./handlers/send-email.handler");
const get_customer_handler_1 = require("./handlers/get-customer.handler");
const get_order_handler_1 = require("./handlers/get-order.handler");
const CommandHandlers = [create_welcome_task_handler_1.CreateWelcomeTaskHandler, send_email_handler_1.SendEmailHandler];
const QueryHandlers = [get_customer_handler_1.GetCustomerHandler, get_order_handler_1.GetOrderHandler];
let DemoModule = class DemoModule {
};
exports.DemoModule = DemoModule;
exports.DemoModule = DemoModule = __decorate([
    (0, common_1.Module)({
        imports: [
            cqrs_1.CqrsModule,
            typeorm_1.TypeOrmModule.forFeature([customer_entity_1.Customer, order_entity_1.Order, task_entity_1.Task, task_type_entity_1.TaskType]),
            seed_module_1.SeedModule,
        ],
        controllers: [demo_controller_1.DemoController],
        providers: [
            demo_service_1.DemoService,
            ...CommandHandlers,
            ...QueryHandlers,
        ],
        exports: [demo_service_1.DemoService],
    })
], DemoModule);
//# sourceMappingURL=demo.module.js.map