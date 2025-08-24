import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsDecimal, IsString } from 'class-validator';

export class CreateOrdersDto {
  @IsString()
  @ApiProperty({ maxLength: 2000, required: true })
  customerName: string;

  @IsDateString()
  @ApiProperty({ type: String, example: '2025-01-01', required: true })
  orderDate: Date;

  @IsDecimal({ force_decimal: true, decimal_digits: '0,2' })
  @ApiProperty({ type: String, example: 1.99, required: true })
  totalAmount: number;
}
