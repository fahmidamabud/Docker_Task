import { IQueryHandler } from '@nestjs/cqrs';
import { Repository } from 'typeorm';
import { GetCustomerQuery } from '../../automation/queries/get-customer.query';
import { Customer } from '../../entities/customer.entity';
export declare class GetCustomerHandler implements IQueryHandler<GetCustomerQuery> {
    private readonly customerRepository;
    private readonly logger;
    constructor(customerRepository: Repository<Customer>);
    execute(query: GetCustomerQuery): Promise<Customer | null>;
}
