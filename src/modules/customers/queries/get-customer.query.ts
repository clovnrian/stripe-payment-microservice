import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { CustomersService } from '../customers.service';

export class GetCustomerQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetCustomerQuery)
export class GetCustomerHandler implements IQueryHandler<GetCustomerQuery> {
  constructor(private readonly customersService: CustomersService) {}

  async execute(query: GetCustomerQuery) {
    return this.customersService.findOne(query.id);
  }
}
