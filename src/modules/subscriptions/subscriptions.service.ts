import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateSubscriptionDto, UpdateSubscriptionDto, ListSubscriptionsDto } from '../../common/dto/subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreateSubscriptionDto): Promise<Stripe.Subscription> {
    return this.stripe.subscriptions.create({
      customer: dto.customer,
      items: dto.items,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Subscription> {
    return this.stripe.subscriptions.retrieve(id);
  }

  async findAll(dto?: ListSubscriptionsDto): Promise<Stripe.ApiList<Stripe.Subscription>> {
    return this.stripe.subscriptions.list({
      customer: dto?.customer,
      status: dto?.status as Stripe.SubscriptionListParams.Status,
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdateSubscriptionDto): Promise<Stripe.Subscription> {
    return this.stripe.subscriptions.update(id, {
      items: dto.items,
      metadata: dto.metadata,
    });
  }

  async cancel(id: string): Promise<Stripe.Subscription> {
    return this.stripe.subscriptions.cancel(id);
  }
}
