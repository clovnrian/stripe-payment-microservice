import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { AttachPaymentMethodDto } from '../../../common/dto/payment-method.dto';
import { PaymentMethodsService } from '../payment-methods.service';

export class AttachPaymentMethodCommand {
  constructor(
    public readonly id: string,
    public readonly dto: AttachPaymentMethodDto,
  ) {}
}

@CommandHandler(AttachPaymentMethodCommand)
export class AttachPaymentMethodHandler implements ICommandHandler<AttachPaymentMethodCommand> {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  async execute(command: AttachPaymentMethodCommand) {
    return this.paymentMethodsService.attach(command.id, command.dto);
  }
}
