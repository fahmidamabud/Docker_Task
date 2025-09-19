import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from '../../entities/customer.entity';
import { Order } from '../../entities/order.entity';
import { Task } from '../../entities/task.entity';
import { TaskType } from '../../entities/task-type.entity';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([Customer, Order, Task, TaskType])],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}