import { IsNotEmpty, IsNumber, IsPositive, IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ description: 'Customer ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  customerId: number;

  @ApiProperty({ description: 'Order amount', example: 199.99 })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  amount: number;

  @ApiProperty({ 
    description: 'Order status', 
    example: 'pending',
    enum: ['pending', 'processing', 'paid', 'completed', 'cancelled'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['pending', 'processing', 'paid', 'completed', 'cancelled'])
  status?: string;
}