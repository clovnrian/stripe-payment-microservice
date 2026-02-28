import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListSubscriptionsDto } from '../../../common/dto/subscription.dto';
import { SubscriptionsService } from '../subscriptions.service';

export class ListSubscriptionsQuery {
  constructor(public readonly dto?: ListSubscriptionsDto) {}
}

@QueryHandler(ListSubscriptionsQuery)
export class ListSubscriptionsHandler implements IQueryHandler<ListSubscriptionsQuery> {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async execute(query: ListSubscriptionsQuery) {
    return this.subscriptionsService.findAll(query.dto);
  }
}
