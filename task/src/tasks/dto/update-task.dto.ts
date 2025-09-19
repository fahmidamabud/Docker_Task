import { IsOptional, IsString, IsIn, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiProperty({ description: 'Task title', example: 'Welcome new customer', required: false })
  @IsOptional()
  @IsString()
  @MinLength(3)
  title?: string;

  @ApiProperty({ description: 'Task note', example: 'Send welcome email and follow up', required: false })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiProperty({ 
    description: 'Task status', 
    example: 'completed',
    enum: ['pending', 'in_progress', 'completed', 'cancelled'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['pending', 'in_progress', 'completed', 'cancelled'])
  status?: string;

  @ApiProperty({ 
    description: 'Task priority', 
    example: 'high',
    enum: ['low', 'normal', 'high', 'urgent'],
    required: false 
  })
  @IsOptional()
  @IsString()
  @IsIn(['low', 'normal', 'high', 'urgent'])
  priority?: string;
}