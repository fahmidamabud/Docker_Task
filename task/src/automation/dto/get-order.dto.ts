import { IsNumber } from 'class-validator';

export class GetOrderDto {
  @IsNumber()
  orderId: number;
}