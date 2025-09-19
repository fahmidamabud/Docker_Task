import { IQueryWithDto } from '../automation.types';
import { GetCustomerDto } from '../dto/get-customer.dto';
export declare class GetCustomerQuery implements IQueryWithDto<GetCustomerDto> {
    readonly customerId: number;
    readonly __dtoType?: GetCustomerDto;
    constructor(customerId: number);
    static fromDto(dto: GetCustomerDto): GetCustomerQuery;
}
