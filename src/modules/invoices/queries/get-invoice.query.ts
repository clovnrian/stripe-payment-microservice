import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InvoicesService } from '../invoices.service';

export class GetInvoiceQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetInvoiceQuery)
export class GetInvoiceHandler implements IQueryHandler<GetInvoiceQuery> {
  constructor(private readonly invoicesService: InvoicesService) {}

  async execute(query: GetInvoiceQuery) {
    return this.invoicesService.findOne(query.id);
  }
}
