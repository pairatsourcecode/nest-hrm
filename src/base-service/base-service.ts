import { baseEntity } from 'src/entities/baseEntity';
import { Repository } from 'typeorm';

export class BaseService<T extends baseEntity> {
  constructor(private readonly repository: Repository<T>) {}

  async findAll(): Promise<T[]> {
    return await this.repository.find();
  }

  async findOneById(id: any): Promise<T | null> {
    return await this.repository.findOne({ where: { id: id } });
  }

  async baseCreate(entity: T): Promise<T> {
    entity.createdBy = null;
    return await this.repository.save(entity);
  }

  async baseUpdate(id: any, entity: T): Promise<T> {
    entity.updatedBy = null;
    return await this.repository.save({ ...entity, id: id });
  }

  async baseRemove(id: any): Promise<void> {
    var entityById = await this.repository.findOneOrFail({ where: { id: id } });
    entityById.deletedBy = null;
    await this.repository.save({ ...entityById, id: id });
    await this.repository.softDelete(id);
    return;
  }
}
