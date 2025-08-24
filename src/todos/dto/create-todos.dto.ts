import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreateTodosDto {
  @IsString()
  @ApiProperty({ type: String, required: true })
  title: string;

  @IsString()
  @ApiProperty({ type: String })
  description: string;

  @IsBoolean()
  @ApiProperty({ type: Boolean, required: true })
  completed: boolean;
}
