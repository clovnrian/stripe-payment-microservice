import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { SubscriptionsController } from './subscriptions.controller';
import { SubscriptionsService } from './subscriptions.service';
import { CreateSubscriptionHandler } from './commands/create-subscription.command';
import { UpdateSubscriptionHandler } from './commands/update-subscription.command';
import { CancelSubscriptionHandler } from './commands/cancel-subscription.command';
import { GetSubscriptionHandler } from './queries/get-subscription.query';
import { ListSubscriptionsHandler } from './queries/list-subscriptions.query';

const CommandHandlers = [CreateSubscriptionHandler, UpdateSubscriptionHandler, CancelSubscriptionHandler];
const QueryHandlers = [GetSubscriptionHandler, ListSubscriptionsHandler];

@Module({
  imports: [CqrsModule],
  controllers: [SubscriptionsController],
  providers: [SubscriptionsService, ...CommandHandlers, ...QueryHandlers],
  exports: [SubscriptionsService],
})
export class SubscriptionsModule {}
