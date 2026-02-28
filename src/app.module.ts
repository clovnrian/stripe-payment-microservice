import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule } from '@nestjs/cqrs';
import { EventEmitterModule } from '@nestjs/event-emitter';
import stripeConfig from './config/stripe.config';
import { StripeModule } from './modules/stripe/stripe.module';
import { CustomersModule } from './modules/customers/customers.module';
import { ProductsModule } from './modules/products/products.module';
import { PricesModule } from './modules/prices/prices.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { CouponsModule } from './modules/coupons/coupons.module';
import { PaymentMethodsModule } from './modules/payment-methods/payment-methods.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { CheckoutModule } from './modules/checkout/checkout.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [stripeConfig] }),
    CqrsModule.forRoot(),
    EventEmitterModule.forRoot(),
    StripeModule,
    CustomersModule,
    ProductsModule,
    PricesModule,
    SubscriptionsModule,
    CouponsModule,
    PaymentMethodsModule,
    InvoicesModule,
    CheckoutModule,
    WebhooksModule,
  ],
})
export class AppModule {}
