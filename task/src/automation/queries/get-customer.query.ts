import { IQueryWithDto } from '../automation.types';
import { AutoRegisterQuery } from '../automation.decorators';
import { GetCustomerDto } from '../dto/get-customer.dto';

@AutoRegisterQuery('getCustomer', GetCustomerDto)
export class GetCustomerQuery implements IQueryWithDto<GetCustomerDto> {
  readonly __dtoType?: GetCustomerDto;

  constructor(public readonly customerId: number) {}

  static fromDto(dto: GetCustomerDto): GetCustomerQuery {
    return new GetCustomerQuery(dto.customerId);
  }
}