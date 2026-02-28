import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListPaymentMethodsDto } from '../../../common/dto/payment-method.dto';
import { PaymentMethodsService } from '../payment-methods.service';

export class ListPaymentMethodsQuery {
  constructor(public readonly dto: ListPaymentMethodsDto) {}
}

@QueryHandler(ListPaymentMethodsQuery)
export class ListPaymentMethodsHandler implements IQueryHandler<ListPaymentMethodsQuery> {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  async execute(query: ListPaymentMethodsQuery) {
    return this.paymentMethodsService.findAll(query.dto);
  }
}
