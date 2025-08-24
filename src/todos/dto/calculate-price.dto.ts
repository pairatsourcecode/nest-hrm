import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CalculatePriceDto {
  @IsNumber()
  @ApiProperty({ type: Number, required: true })
  price: number;

  @IsNumber()
  @ApiProperty({ type: Number, required: true })
  discount: number;
}
