import type { IRepository } from "@/types/repository";
import { NotFoundError } from "@/utils/errors";

export abstract class BaseRepository<
  T,
  TCreate = Partial<T>,
  TUpdate = Partial<T>,
> implements IRepository<T, TCreate, TUpdate>
{
  protected readonly entityName: string;

  constructor(entityName: string) {
    this.entityName = entityName;
  }

  protected notFound(id: string): never {
    throw new NotFoundError(this.entityName, id);
  }

  abstract findAll(): Promise<T[]>;
  abstract findById(id: string): Promise<T | null>;
  abstract create(data: TCreate): Promise<T>;
  abstract update(id: string, data: TUpdate): Promise<T>;
  abstract delete(id: string): Promise<void>;
}
