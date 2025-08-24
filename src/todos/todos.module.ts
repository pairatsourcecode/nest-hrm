import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/database.module';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

@Module({
  imports: [DatabaseModule],
  controllers: [TodosController],
  providers: [TodosService],
  exports: [TodosService]
})
export class TodosModule {}
