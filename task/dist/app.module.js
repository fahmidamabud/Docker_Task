"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const automation_module_1 = require("./automation/automation.module");
const demo_module_1 = require("./demo/demo.module");
const customers_module_1 = require("./customers/customers.module");
const orders_module_1 = require("./orders/orders.module");
const tasks_module_1 = require("./tasks/tasks.module");
const task_types_module_1 = require("./task-types/task-types.module");
const database_config_1 = require("./config/database.config");
typeorm_1.TypeOrmModule.forRoot({
    type: 'mssql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '1433', 10),
    username: process.env.DB_USERNAME || 'sa',
    password: process.env.DB_PASSWORD || 'YourPassword123!',
    database: process.env.DB_DATABASE || 'automation_demo',
    autoLoadEntities: true,
    synchronize: true,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
}),
    typeorm_1.TypeOrmModule.forRoot(database_config_1.databaseConfig);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot(database_config_1.databaseConfig),
            automation_module_1.AutomationModule,
            demo_module_1.DemoModule,
            customers_module_1.CustomersModule,
            orders_module_1.OrdersModule,
            tasks_module_1.TasksModule,
            task_types_module_1.TaskTypesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map