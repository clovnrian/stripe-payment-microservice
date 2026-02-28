import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PaymentMethodsService } from '../payment-methods.service';

export class GetPaymentMethodQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetPaymentMethodQuery)
export class GetPaymentMethodHandler implements IQueryHandler<GetPaymentMethodQuery> {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  async execute(query: GetPaymentMethodQuery) {
    return this.paymentMethodsService.findOne(query.id);
  }
}
