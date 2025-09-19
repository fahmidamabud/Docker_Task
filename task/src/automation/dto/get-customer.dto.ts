import { IsNumber } from 'class-validator';

export class GetCustomerDto {
  @IsNumber()
  customerId: number;
}