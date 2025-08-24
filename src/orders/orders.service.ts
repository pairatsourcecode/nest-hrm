import { Injectable } from '@nestjs/common';
import { CreateOrdersDto } from './dto/create-orders.dto';
import { UpdateOrdersDto } from './dto/update-orders.dto';
import { OrdersEntity } from './entities/orders.entity';
import { BaseService } from 'src/base-service/base-service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class OrdersService {
  private readonly orderBaseService: BaseService<OrdersEntity>;

  constructor(
    @InjectRepository(OrdersEntity)
    private orderRepository: Repository<OrdersEntity>,
  ) {
    this.orderBaseService = new BaseService<OrdersEntity>(this.orderRepository);
  }

  async create(createOrdersDto: CreateOrdersDto): Promise<OrdersEntity> {
    var orderEntity = new OrdersEntity();
    orderEntity.customerName = createOrdersDto.customerName;
    orderEntity.orderDate = createOrdersDto.orderDate;
    orderEntity.totalAmount = createOrdersDto.totalAmount;

    var result = await this.orderBaseService.baseCreate(orderEntity);
    return result;
  }

  async findAll(): Promise<OrdersEntity[]> {
    var dataOrder = await this.orderBaseService.findAll();
    return dataOrder;
  }

  async findOne(id: string): Promise<OrdersEntity | null> {
    var orderById = await this.orderBaseService.findOneById(id);
    return orderById;
  }

  async update(
    id: string,
    updateOrdersDto: UpdateOrdersDto,
  ): Promise<OrdersEntity | null> {
    var orderbyId = await this.orderBaseService.findOneById(id);
    if (orderbyId) {
      orderbyId.customerName = updateOrdersDto.customerName;
      orderbyId.orderDate = updateOrdersDto.orderDate;
      orderbyId.totalAmount = updateOrdersDto.totalAmount;

      orderbyId = await this.orderBaseService.baseUpdate(id, orderbyId);
    }
    return orderbyId;
  }

  async remove(id: string) {
    await this.orderBaseService.baseRemove(id);
  }
}
