import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateCheckoutSessionDto } from '../../../common/dto/checkout.dto';
import { CheckoutService } from '../checkout.service';

export class CreateCheckoutSessionCommand {
  constructor(public readonly dto: CreateCheckoutSessionDto) {}
}

@CommandHandler(CreateCheckoutSessionCommand)
export class CreateCheckoutSessionHandler implements ICommandHandler<CreateCheckoutSessionCommand> {
  constructor(private readonly checkoutService: CheckoutService) {}

  async execute(command: CreateCheckoutSessionCommand) {
    return this.checkoutService.createSession(command.dto);
  }
}
