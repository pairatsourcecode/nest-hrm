import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt } from 'class-validator';

export class ReverseArrayDto {
  @IsArray()
  @IsInt({ each: true })
  @ApiProperty({ type: [Number], example: '[1,2,3,4]' })
  dataArray: number[];
}
