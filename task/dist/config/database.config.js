"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const customer_entity_1 = require("../entities/customer.entity");
const order_entity_1 = require("../entities/order.entity");
const task_entity_1 = require("../entities/task.entity");
const task_type_entity_1 = require("../entities/task-type.entity");
exports.databaseConfig = {
    type: 'mssql',
    host: process.env.DB_HOST || 'sqlserver',
    port: parseInt(process.env.DB_PORT) || 1433,
    username: process.env.DB_USERNAME || 'sa',
    password: process.env.DB_PASSWORD || 'YourPassword123!',
    database: process.env.DB_DATABASE || 'automation_demo',
    synchronize: true,
    logging: false,
    entities: [customer_entity_1.Customer, order_entity_1.Order, task_entity_1.Task, task_type_entity_1.TaskType],
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
};
//# sourceMappingURL=database.config.js.map