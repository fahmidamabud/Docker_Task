import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Customer } from '../entities/customer.entity';
import { Order } from '../entities/order.entity';
import { Task } from '../entities/task.entity';
import { TaskType } from '../entities/task-type.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mssql',
  host: process.env.DB_HOST || 'sqlserver', //use docker service name
  port: parseInt(process.env.DB_PORT) || 1433,
  username: process.env.DB_USERNAME || 'sa',
  password: process.env.DB_PASSWORD || 'YourPassword123!',
  database: process.env.DB_DATABASE || 'automation_demo',
  synchronize: true, // Auto-create tables in demo
  logging: false,
  entities: [Customer, Order, Task, TaskType],
  options: {
    encrypt: false, // Use true for Azure
    trustServerCertificate: true, // Use false for production
  },
};