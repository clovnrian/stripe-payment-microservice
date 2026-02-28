import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateSubscriptionDto } from '../../../common/dto/subscription.dto';
import { SubscriptionsService } from '../subscriptions.service';

export class CreateSubscriptionCommand {
  constructor(public readonly dto: CreateSubscriptionDto) {}
}

@CommandHandler(CreateSubscriptionCommand)
export class CreateSubscriptionHandler implements ICommandHandler<CreateSubscriptionCommand> {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async execute(command: CreateSubscriptionCommand) {
    return this.subscriptionsService.create(command.dto);
  }
}
