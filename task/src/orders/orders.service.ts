import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { Customer } from '../entities/customer.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    try {
      const customer = await this.customerRepository.findOne({
        where: { id: createOrderDto.customerId },
      });

      if (!customer) {
        throw new BadRequestException(`Customer with ID ${createOrderDto.customerId} not found`);
      }

      const order = this.orderRepository.create({
        ...createOrderDto,
        status: createOrderDto.status || 'pending',
      });

      const savedOrder = await this.orderRepository.save(order);
      
      this.logger.log(`Order created with ID: ${savedOrder.id}`);
      return this.findOne(savedOrder.id);
    } catch (error) {
      this.logger.error(`Failed to create order: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: ['customer'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['customer'],
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return order;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);

    Object.assign(order, updateOrderDto);
    const updatedOrder = await this.orderRepository.save(order);
    
    this.logger.log(`Order updated with ID: ${updatedOrder.id}`);
    return this.findOne(updatedOrder.id);
  }

  async remove(id: number): Promise<void> {
    const order = await this.findOne(id);
    await this.orderRepository.remove(order);
    
    this.logger.log(`Order deleted with ID: ${id}`);
  }

  async findByCustomerId(customerId: number): Promise<Order[]> {
    const customer = await this.customerRepository.findOne({
      where: { id: customerId },
    });

    if (!customer) {
      throw new BadRequestException(`Customer with ID ${customerId} not found`);
    }

    return this.orderRepository.find({
      where: { customerId },
      relations: ['customer'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: string): Promise<Order[]> {
    return this.orderRepository.find({
      where: { status },
      relations: ['customer'],
      order: { createdAt: 'DESC' },
    });
  }

  async getOrderStats(): Promise<{
    total: number;
    pending: number;
    processing: number;
    paid: number;
    completed: number;
    cancelled: number;
    totalAmount: number;
  }> {
    const [orders, total] = await this.orderRepository.findAndCount();
    
    const stats = {
      total,
      pending: 0,
      processing: 0,
      paid: 0,
      completed: 0,
      cancelled: 0,
      totalAmount: 0,
    };

    orders.forEach(order => {
      stats[order.status as keyof typeof stats] = (stats[order.status as keyof typeof stats] as number) + 1;
      stats.totalAmount += Number(order.amount);
    });

    return stats;
  }
}