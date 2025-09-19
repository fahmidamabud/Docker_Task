import { IsNotEmpty, IsNumber, IsPositive, IsString, IsOptional, IsIn, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ description: 'Customer ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  customerId: number;

  @ApiProperty({ description: 'Task type ID', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  taskTypeId: number;

  @ApiProperty({ description: 'Task title', example: 'Welcome new customer' })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  title: string;

  @ApiProperty({ description: 'Task note', example: 'Send welcome email and follow up', required: false })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiProperty({ 
    description: 'Task status', 
    example: 'pending',
    enum: ['pending', 'in_progress', 'completed', 'cancelled'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['pending', 'in_progress', 'completed', 'cancelled'])
  status?: string;

  @ApiProperty({ 
    description: 'Task priority', 
    example: 'normal',
    enum: ['low', 'normal', 'high', 'urgent'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['low', 'normal', 'high', 'urgent'])
  priority?: string;
}