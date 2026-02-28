import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateCheckoutSessionDto } from '../../common/dto/checkout.dto';

@Injectable()
export class CheckoutService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async createSession(dto: CreateCheckoutSessionDto): Promise<Stripe.Checkout.Session> {
    return this.stripe.checkout.sessions.create({
      line_items: dto.line_items,
      mode: dto.mode,
      success_url: dto.success_url,
      cancel_url: dto.cancel_url,
      customer: dto.customer,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Checkout.Session> {
    return this.stripe.checkout.sessions.retrieve(id);
  }
}
