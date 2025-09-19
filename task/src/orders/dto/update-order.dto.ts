import { IsOptional, IsNumber, IsPositive, IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateOrderDto {
  @ApiProperty({ description: 'Order amount', example: 199.99, required: false })
  @IsOptional()
  @IsNumber()
  @IsPositive()
  amount?: number;

  @ApiProperty({ 
    description: 'Order status', 
    example: 'paid',
    enum: ['pending', 'processing', 'paid', 'completed', 'cancelled'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['pending', 'processing', 'paid', 'completed', 'cancelled'])
  status?: string;
}