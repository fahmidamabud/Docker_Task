import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateWelcomeTaskDto {
  @IsNumber()
  customerId: number;

  @IsString()
  customerEmail: string;

  @IsString()
  @IsOptional()
  priority?: string;

  @IsString()
  @IsOptional()
  note?: string;
}