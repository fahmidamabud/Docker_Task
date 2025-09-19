import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';
import { GetCustomerQuery } from '../../automation/queries/get-customer.query';
import { Customer } from '../../entities/customer.entity';

@QueryHandler(GetCustomerQuery)
export class GetCustomerHandler implements IQueryHandler<GetCustomerQuery> {
  private readonly logger = new Logger(GetCustomerHandler.name);

  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async execute(query: GetCustomerQuery): Promise<Customer | null> {
    this.logger.log(`Fetching customer ${query.customerId}`);

    const customer = await this.customerRepository.findOne({
      where: { id: query.customerId },
    });

    if (!customer) {
      this.logger.warn(`Customer ${query.customerId} not found`);
      return null;
    }

    this.logger.log(`Successfully fetched customer ${customer.name} (${customer.email})`);
    return customer;
  }
}