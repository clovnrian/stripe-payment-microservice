import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListPricesDto } from '../../../common/dto/price.dto';
import { PricesService } from '../prices.service';

export class ListPricesQuery {
  constructor(public readonly dto?: ListPricesDto) {}
}

@QueryHandler(ListPricesQuery)
export class ListPricesHandler implements IQueryHandler<ListPricesQuery> {
  constructor(private readonly pricesService: PricesService) {}

  async execute(query: ListPricesQuery) {
    return this.pricesService.findAll(query.dto);
  }
}
