import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PaymentMethodsController } from './payment-methods.controller';
import { PaymentMethodsService } from './payment-methods.service';
import { CreatePaymentMethodHandler } from './commands/create-payment-method.command';
import { AttachPaymentMethodHandler } from './commands/attach-payment-method.command';
import { DetachPaymentMethodHandler } from './commands/detach-payment-method.command';
import { GetPaymentMethodHandler } from './queries/get-payment-method.query';
import { ListPaymentMethodsHandler } from './queries/list-payment-methods.query';

const CommandHandlers = [CreatePaymentMethodHandler, AttachPaymentMethodHandler, DetachPaymentMethodHandler];
const QueryHandlers = [GetPaymentMethodHandler, ListPaymentMethodsHandler];

@Module({
  imports: [CqrsModule],
  controllers: [PaymentMethodsController],
  providers: [PaymentMethodsService, ...CommandHandlers, ...QueryHandlers],
  exports: [PaymentMethodsService],
})
export class PaymentMethodsModule {}
