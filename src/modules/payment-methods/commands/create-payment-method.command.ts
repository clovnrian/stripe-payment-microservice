import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreatePaymentMethodDto } from '../../../common/dto/payment-method.dto';
import { PaymentMethodsService } from '../payment-methods.service';

export class CreatePaymentMethodCommand {
  constructor(public readonly dto: CreatePaymentMethodDto) {}
}

@CommandHandler(CreatePaymentMethodCommand)
export class CreatePaymentMethodHandler implements ICommandHandler<CreatePaymentMethodCommand> {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  async execute(command: CreatePaymentMethodCommand) {
    return this.paymentMethodsService.create(command.dto);
  }
}
