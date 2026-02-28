import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListInvoicesDto } from '../../../common/dto/invoice.dto';
import { InvoicesService } from '../invoices.service';

export class ListInvoicesQuery {
  constructor(public readonly dto?: ListInvoicesDto) {}
}

@QueryHandler(ListInvoicesQuery)
export class ListInvoicesHandler implements IQueryHandler<ListInvoicesQuery> {
  constructor(private readonly invoicesService: InvoicesService) {}

  async execute(query: ListInvoicesQuery) {
    return this.invoicesService.findAll(query.dto);
  }
}
