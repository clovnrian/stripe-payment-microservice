export interface IStripeService<TCreate, TUpdate, TEntity> {
  create(dto: TCreate): Promise<TEntity>;
  findOne(id: string): Promise<TEntity>;
  findAll(params?: Record<string, unknown>): Promise<{ data: TEntity[] }>;
  update(id: string, dto: TUpdate): Promise<TEntity>;
  remove(id: string): Promise<{ id: string; deleted: boolean }>;
}
