import { baseEntity } from 'src/entities/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('Todos')
export class TodosEntity extends baseEntity {
  @Column({ length: 2000, nullable: true })
  title?: string;

  @Column({ length: 2000, nullable: true })
  description?: string;

  @Column({ nullable: true })
  completed?: boolean;
}
