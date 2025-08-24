import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersEntity } from './orders/entities/orders.entity';
import { TodosModule } from './todos/todos.module';
import { TodosEntity } from './todos/entities/todos.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrdersEntity, TodosEntity])],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
