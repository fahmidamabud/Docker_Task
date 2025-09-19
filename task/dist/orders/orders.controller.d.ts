import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersController {
    private readonly ordersService;
    private readonly logger;
    constructor(ordersService: OrdersService);
    create(createOrderDto: CreateOrderDto): Promise<import("../entities/order.entity").Order>;
    findAll(status?: string, customerId?: string): Promise<import("../entities/order.entity").Order[]>;
    getStats(): Promise<{
        total: number;
        pending: number;
        processing: number;
        paid: number;
        completed: number;
        cancelled: number;
        totalAmount: number;
    }>;
    findOne(id: number): Promise<import("../entities/order.entity").Order>;
    update(id: number, updateOrderDto: UpdateOrderDto): Promise<import("../entities/order.entity").Order>;
    remove(id: number): Promise<{
        message: string;
    }>;
    findByCustomer(customerId: number): Promise<import("../entities/order.entity").Order[]>;
}
