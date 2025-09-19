import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { DemoController } from './demo.controller';
import { DemoService } from './demo.service';
import { Customer } from '../entities/customer.entity';
import { Order } from '../entities/order.entity';
import { Task } from '../entities/task.entity';
import { TaskType } from '../entities/task-type.entity';
import { SeedModule } from '../database/seeds/seed.module';

// Import all handlers
import { CreateWelcomeTaskHandler } from './handlers/create-welcome-task.handler';
import { SendEmailHandler } from './handlers/send-email.handler';
import { GetCustomerHandler } from './handlers/get-customer.handler';
import { GetOrderHandler } from './handlers/get-order.handler';

const CommandHandlers = [CreateWelcomeTaskHandler, SendEmailHandler];
const QueryHandlers = [GetCustomerHandler, GetOrderHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([Customer, Order, Task, TaskType]),
    SeedModule,
  ],
  controllers: [DemoController],
  providers: [
    DemoService,
    ...CommandHandlers,
    ...QueryHandlers,
  ],
  exports: [DemoService],
})
export class DemoModule {}