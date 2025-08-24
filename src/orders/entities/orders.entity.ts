import { baseEntity } from 'src/entities/baseEntity';
import { Column, Entity } from 'typeorm';

@Entity('Orders')
export class OrdersEntity extends baseEntity {
  @Column({
    name: 'custormer_name',
    length: 2000,
    nullable: true,
  })
  customerName?: string;

  @Column({ name: 'order_date', type: 'timestamp', nullable: true })
  orderDate?: Date;

  @Column({
    name: 'total_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  totalAmount?: number;
}
