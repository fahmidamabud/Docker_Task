import { IQueryWithDto } from '../automation.types';
import { GetOrderDto } from '../dto/get-order.dto';
export declare class GetOrderQuery implements IQueryWithDto<GetOrderDto> {
    readonly orderId: number;
    readonly __dtoType?: GetOrderDto;
    constructor(orderId: number);
    static fromDto(dto: GetOrderDto): GetOrderQuery;
}
