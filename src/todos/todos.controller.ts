import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTodosDto } from './dto/create-todos.dto';
import { UpdateTodosDto } from './dto/update-todos.dto';
import { TodosService } from './todos.service';
import { ReverseArrayDto } from './dto/reverse-array.dto';
import { CalculatePriceDto } from './dto/calculate-price.dto';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post('reverse-array')
  reverseArray(@Body() payload: ReverseArrayDto) {
    return this.todosService.reverseArray(payload);
  }

  @Post('calculateDiscountedPrice')
  calculateDiscountedPrice(@Body() calculatePriceDto: CalculatePriceDto) {
    return this.todosService.calculateDiscountedPrice(
      calculatePriceDto.price,
      calculatePriceDto.discount,
    );
  }

  @Post()
  create(@Body() createTodosDto: CreateTodosDto) {
    return this.todosService.create(createTodosDto);
  }

  @Get()
  findAll() {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodosDto: UpdateTodosDto) {
    return this.todosService.update(id, updateTodosDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.remove(id);
  }
}
