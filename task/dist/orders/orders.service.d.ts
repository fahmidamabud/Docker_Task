import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { Customer } from '../entities/customer.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersService {
    private readonly orderRepository;
    private readonly customerRepository;
    private readonly logger;
    constructor(orderRepository: Repository<Order>, customerRepository: Repository<Customer>);
    create(createOrderDto: CreateOrderDto): Promise<Order>;
    findAll(): Promise<Order[]>;
    findOne(id: number): Promise<Order>;
    update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order>;
    remove(id: number): Promise<void>;
    findByCustomerId(customerId: number): Promise<Order[]>;
    findByStatus(status: string): Promise<Order[]>;
    getOrderStats(): Promise<{
        total: number;
        pending: number;
        processing: number;
        paid: number;
        completed: number;
        cancelled: number;
        totalAmount: number;
    }>;
}
