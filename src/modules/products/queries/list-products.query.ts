import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListProductsDto } from '../../../common/dto/product.dto';
import { ProductsService } from '../products.service';

export class ListProductsQuery {
  constructor(public readonly dto?: ListProductsDto) {}
}

@QueryHandler(ListProductsQuery)
export class ListProductsHandler implements IQueryHandler<ListProductsQuery> {
  constructor(private readonly productsService: ProductsService) {}

  async execute(query: ListProductsQuery) {
    return this.productsService.findAll(query.dto);
  }
}
