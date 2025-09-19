import { IQueryWithDto } from '../automation.types';
import { AutoRegisterQuery } from '../automation.decorators';
import { GetOrderDto } from '../dto/get-order.dto';

@AutoRegisterQuery('getOrder', GetOrderDto)
export class GetOrderQuery implements IQueryWithDto<GetOrderDto> {
  readonly __dtoType?: GetOrderDto;

  constructor(public readonly orderId: number) {}

  static fromDto(dto: GetOrderDto): GetOrderQuery {
    return new GetOrderQuery(dto.orderId);
  }
}