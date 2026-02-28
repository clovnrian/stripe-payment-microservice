import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { SubscriptionsService } from '../subscriptions.service';

export class CancelSubscriptionCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(CancelSubscriptionCommand)
export class CancelSubscriptionHandler implements ICommandHandler<CancelSubscriptionCommand> {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async execute(command: CancelSubscriptionCommand) {
    return this.subscriptionsService.cancel(command.id);
  }
}
