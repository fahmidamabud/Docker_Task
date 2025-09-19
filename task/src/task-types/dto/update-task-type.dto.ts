import { IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskTypeDto {
  @ApiProperty({ description: 'Task type name', example: 'Welcome Task', required: false })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;
}