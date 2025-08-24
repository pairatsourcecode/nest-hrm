import { Injectable } from '@nestjs/common';
import { CreateTodosDto } from './dto/create-todos.dto';
import { UpdateTodosDto } from './dto/update-todos.dto';
import { ReverseArrayDto } from './dto/reverse-array.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TodosEntity } from './entities/todos.entity';
import { Repository } from 'typeorm';
import { BaseService } from 'src/base-service/base-service';

@Injectable()
export class TodosService {
  private readonly todosBaseService: BaseService<TodosEntity>;
  constructor(
    @InjectRepository(TodosEntity)
    private todosRepository: Repository<TodosEntity>,
  ) {
    this.todosBaseService = new BaseService<TodosEntity>(this.todosRepository);
  }

  async create(createTodosDto: CreateTodosDto): Promise<TodosEntity> {
    var todosEntity = new TodosEntity();
    todosEntity.title = createTodosDto.title;
    todosEntity.description = createTodosDto.description;
    todosEntity.completed = createTodosDto.completed;

    var result = await this.todosBaseService.baseCreate(todosEntity);
    return result;
  }

  reverseArray(objArray: ReverseArrayDto): number[] {
    var arrayInt = [...objArray.dataArray];

    var arrayReverse = arrayInt.map((val_arr: number, i_arr: number) => {
      return arrayInt[arrayInt.length - 1 - i_arr];
    });

    return arrayReverse;
  }

  calculateDiscountedPrice(price: number, discount: number): number {
    if (discount > 0 && discount < 100) {
      return price - price * (discount / 100);
    }
    return price;
  }

  async findAll(): Promise<TodosEntity[]> {
    var todosData = await this.todosRepository.find();
    return todosData;
  }

  async findOne(id: string): Promise<TodosEntity> {
    var todosById = await this.todosRepository.findOneOrFail({
      where: {
        id: id,
      },
    });

    return todosById;
  }

  async update(
    id: string,
    updateTodosDto: UpdateTodosDto,
  ): Promise<TodosEntity> {
    var todosById = await this.todosRepository.findOneOrFail({
      where: {
        id: id,
      },
    });

    todosById.title = updateTodosDto.title;
    todosById.description = updateTodosDto.description;
    todosById.completed = updateTodosDto.completed;

    todosById = await this.todosBaseService.baseUpdate(id, todosById);

    return todosById;
  }

  async remove(id: string): Promise<void> {
    await this.todosBaseService.baseRemove(id);
  }
}
