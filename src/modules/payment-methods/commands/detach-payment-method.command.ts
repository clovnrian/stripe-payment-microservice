import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { PaymentMethodsService } from '../payment-methods.service';

export class DetachPaymentMethodCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(DetachPaymentMethodCommand)
export class DetachPaymentMethodHandler implements ICommandHandler<DetachPaymentMethodCommand> {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  async execute(command: DetachPaymentMethodCommand) {
    return this.paymentMethodsService.detach(command.id);
  }
}
