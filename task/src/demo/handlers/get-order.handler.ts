import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';
import { GetOrderQuery } from '../../automation/queries/get-order.query';
import { Order } from '../../entities/order.entity';

@QueryHandler(GetOrderQuery)
export class GetOrderHandler implements IQueryHandler<GetOrderQuery> {
  private readonly logger = new Logger(GetOrderHandler.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async execute(query: GetOrderQuery): Promise<Order | null> {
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
}