import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { SubscriptionsService } from '../subscriptions.service';

export class GetSubscriptionQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetSubscriptionQuery)
export class GetSubscriptionHandler implements IQueryHandler<GetSubscriptionQuery> {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async execute(query: GetSubscriptionQuery) {
    return this.subscriptionsService.findOne(query.id);
  }
}
