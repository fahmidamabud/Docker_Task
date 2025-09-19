import { IQueryHandler } from '@nestjs/cqrs';
import { Repository } from 'typeorm';
import { GetOrderQuery } from '../../automation/queries/get-order.query';
import { Order } from '../../entities/order.entity';
export declare class GetOrderHandler implements IQueryHandler<GetOrderQuery> {
    private readonly orderRepository;
    private readonly logger;
    constructor(orderRepository: Repository<Order>);
    execute(query: GetOrderQuery): Promise<Order | null>;
}
