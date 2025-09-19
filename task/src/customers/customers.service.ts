import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from '../entities/customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  private readonly logger = new Logger(CustomersService.name);

  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    try {
      const existingCustomer = await this.customerRepository.findOne({
        where: { email: createCustomerDto.email },
      });

      if (existingCustomer) {
        throw new ConflictException(`Customer with email ${createCustomerDto.email} already exists`);
      }

      const customer = this.customerRepository.create(createCustomerDto);
      const savedCustomer = await this.customerRepository.save(customer);
      
      this.logger.log(`Customer created with ID: ${savedCustomer.id}`);
      return savedCustomer;
    } catch (error) {
      this.logger.error(`Failed to create customer: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Customer[]> {
    return this.customerRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Customer> {
    const customer = await this.customerRepository.findOne({
      where: { id },
      relations: ['orders', 'tasks'],
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }

    return customer;
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto): Promise<Customer> {
    const customer = await this.findOne(id);

    if (updateCustomerDto.email && updateCustomerDto.email !== customer.email) {
      const existingCustomer = await this.customerRepository.findOne({
        where: { email: updateCustomerDto.email },
      });

      if (existingCustomer) {
        throw new ConflictException(`Customer with email ${updateCustomerDto.email} already exists`);
      }
    }

    Object.assign(customer, updateCustomerDto);
    const updatedCustomer = await this.customerRepository.save(customer);
    
    this.logger.log(`Customer updated with ID: ${updatedCustomer.id}`);
    return updatedCustomer;
  }

  async remove(id: number): Promise<void> {
    const customer = await this.findOne(id);
    await this.customerRepository.remove(customer);
    
    this.logger.log(`Customer deleted with ID: ${id}`);
  }

  async findByEmail(email: string): Promise<Customer | null> {
    return this.customerRepository.findOne({
      where: { email },
    });
  }

  async getCustomerStats(id: number): Promise<{
    totalOrders: number;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
  }> {
    const customer = await this.customerRepository.findOne({
      where: { id },
      relations: ['orders', 'tasks'],
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }

    const totalOrders = customer.orders?.length || 0;
    const totalTasks = customer.tasks?.length || 0;
    const completedTasks = customer.tasks?.filter(task => task.status === 'completed').length || 0;
    const pendingTasks = customer.tasks?.filter(task => task.status === 'pending').length || 0;

    return {
      totalOrders,
      totalTasks,
      completedTasks,
      pendingTasks,
    };
  }
}