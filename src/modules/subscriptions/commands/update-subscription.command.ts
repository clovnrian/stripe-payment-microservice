import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateSubscriptionDto } from '../../../common/dto/subscription.dto';
import { SubscriptionsService } from '../subscriptions.service';

export class UpdateSubscriptionCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateSubscriptionDto,
  ) {}
}

@CommandHandler(UpdateSubscriptionCommand)
export class UpdateSubscriptionHandler implements ICommandHandler<UpdateSubscriptionCommand> {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  async execute(command: UpdateSubscriptionCommand) {
    return this.subscriptionsService.update(command.id, command.dto);
  }
}
