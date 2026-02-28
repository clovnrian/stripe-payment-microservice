import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreatePriceDto, UpdatePriceDto, ListPricesDto } from '../../common/dto/price.dto';

@Injectable()
export class PricesService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreatePriceDto): Promise<Stripe.Price> {
    return this.stripe.prices.create({
      product: dto.product,
      unit_amount: dto.unit_amount,
      currency: dto.currency,
      recurring: dto.recurring,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Price> {
    return this.stripe.prices.retrieve(id);
  }

  async findAll(dto?: ListPricesDto): Promise<Stripe.ApiList<Stripe.Price>> {
    return this.stripe.prices.list({
      product: dto?.product,
      active: dto?.active,
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdatePriceDto): Promise<Stripe.Price> {
    return this.stripe.prices.update(id, {
      nickname: dto.nickname,
      active: dto.active,
      metadata: dto.metadata,
    });
  }
}
