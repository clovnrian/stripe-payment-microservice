import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListCustomersDto } from '../../../common/dto/customer.dto';
import { CustomersService } from '../customers.service';

export class ListCustomersQuery {
  constructor(public readonly dto?: ListCustomersDto) {}
}

@QueryHandler(ListCustomersQuery)
export class ListCustomersHandler implements IQueryHandler<ListCustomersQuery> {
  constructor(private readonly customersService: CustomersService) {}

  async execute(query: ListCustomersQuery) {
    return this.customersService.findAll(query.dto);
  }
}
