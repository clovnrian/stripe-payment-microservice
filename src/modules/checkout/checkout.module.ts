import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CheckoutController } from './checkout.controller';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutSessionHandler } from './commands/create-checkout-session.command';
import { GetCheckoutSessionHandler } from './queries/get-checkout-session.query';

const CommandHandlers = [CreateCheckoutSessionHandler];
const QueryHandlers = [GetCheckoutSessionHandler];

@Module({
  imports: [CqrsModule],
  controllers: [CheckoutController],
  providers: [CheckoutService, ...CommandHandlers, ...QueryHandlers],
})
export class CheckoutModule {}
