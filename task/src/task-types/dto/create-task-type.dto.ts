import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskTypeDto {
  @ApiProperty({ description: 'Task type name', example: 'Welcome Task' })
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  name: string;
}