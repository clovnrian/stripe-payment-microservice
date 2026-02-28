import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { CheckoutService } from '../checkout.service';

export class GetCheckoutSessionQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetCheckoutSessionQuery)
export class GetCheckoutSessionHandler implements IQueryHandler<GetCheckoutSessionQuery> {
  constructor(private readonly checkoutService: CheckoutService) {}

  async execute(query: GetCheckoutSessionQuery) {
    return this.checkoutService.findOne(query.id);
  }
}
