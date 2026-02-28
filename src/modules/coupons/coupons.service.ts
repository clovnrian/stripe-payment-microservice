import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateCouponDto, UpdateCouponDto, ListCouponsDto } from '../../common/dto/coupon.dto';

@Injectable()
export class CouponsService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreateCouponDto): Promise<Stripe.Coupon> {
    return this.stripe.coupons.create({
      percent_off: dto.percent_off,
      amount_off: dto.amount_off,
      currency: dto.currency,
      duration: dto.duration,
      duration_in_months: dto.duration_in_months,
      name: dto.name,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Coupon> {
    return this.stripe.coupons.retrieve(id);
  }

  async findAll(dto?: ListCouponsDto): Promise<Stripe.ApiList<Stripe.Coupon>> {
    return this.stripe.coupons.list({
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdateCouponDto): Promise<Stripe.Coupon> {
    return this.stripe.coupons.update(id, {
      name: dto.name,
      metadata: dto.metadata,
    });
  }

  async remove(id: string): Promise<Stripe.DeletedCoupon> {
    return this.stripe.coupons.del(id);
  }
}
