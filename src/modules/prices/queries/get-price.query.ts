import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PricesService } from '../prices.service';

export class GetPriceQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetPriceQuery)
export class GetPriceHandler implements IQueryHandler<GetPriceQuery> {
  constructor(private readonly pricesService: PricesService) {}

  async execute(query: GetPriceQuery) {
    return this.pricesService.findOne(query.id);
  }
}
