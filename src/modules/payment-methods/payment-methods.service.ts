import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreatePaymentMethodDto, AttachPaymentMethodDto, ListPaymentMethodsDto } from '../../common/dto/payment-method.dto';

@Injectable()
export class PaymentMethodsService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreatePaymentMethodDto): Promise<Stripe.PaymentMethod> {
    return this.stripe.paymentMethods.create({
      type: dto.type as Stripe.PaymentMethodCreateParams.Type,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.PaymentMethod> {
    return this.stripe.paymentMethods.retrieve(id);
  }

  async findAll(dto: ListPaymentMethodsDto): Promise<Stripe.ApiList<Stripe.PaymentMethod>> {
    return this.stripe.paymentMethods.list({
      customer: dto.customer,
      type: dto.type as Stripe.PaymentMethodListParams.Type,
      limit: dto.limit,
      starting_after: dto.starting_after,
    });
  }

  async attach(id: string, dto: AttachPaymentMethodDto): Promise<Stripe.PaymentMethod> {
    return this.stripe.paymentMethods.attach(id, { customer: dto.customer });
  }

  async detach(id: string): Promise<Stripe.PaymentMethod> {
    return this.stripe.paymentMethods.detach(id);
  }
}
