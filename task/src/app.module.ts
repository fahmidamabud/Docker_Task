import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutomationModule } from './automation/automation.module';
import { DemoModule } from './demo/demo.module';
import { CustomersModule } from './customers/customers.module';
import { OrdersModule } from './orders/orders.module';
import { TasksModule } from './tasks/tasks.module';
import { TaskTypesModule } from './task-types/task-types.module';
import { databaseConfig } from './config/database.config';



TypeOrmModule.forRoot({
  type: 'mssql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '1433', 10),
  username: process.env.DB_USERNAME || 'sa',
  password: process.env.DB_PASSWORD || 'YourPassword123!',
  database: process.env.DB_DATABASE || 'automation_demo',
  autoLoadEntities: true,
  synchronize: true,
  options: {
    encrypt: false, // required for local dev
    trustServerCertificate: true,
  },
}),
TypeOrmModule.forRoot(databaseConfig);
@Module({
  imports: [
    TypeOrmModule.forRoot(databaseConfig),
    AutomationModule,
    DemoModule,
    CustomersModule,
    OrdersModule,
    TasksModule,
    TaskTypesModule,
  ],
})



export class AppModule {}