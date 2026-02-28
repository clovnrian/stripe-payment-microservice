import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ProductsService } from '../products.service';

export class GetProductQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetProductQuery)
export class GetProductHandler implements IQueryHandler<GetProductQuery> {
  constructor(private readonly productsService: ProductsService) {}

  async execute(query: GetProductQuery) {
    return this.productsService.findOne(query.id);
  }
}
