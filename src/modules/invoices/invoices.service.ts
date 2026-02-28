import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateInvoiceDto, UpdateInvoiceDto, ListInvoicesDto } from '../../common/dto/invoice.dto';

@Injectable()
export class InvoicesService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreateInvoiceDto): Promise<Stripe.Invoice> {
    return this.stripe.invoices.create({
      customer: dto.customer,
      subscription: dto.subscription,
      description: dto.description,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Invoice> {
    return this.stripe.invoices.retrieve(id);
  }

  async findAll(dto?: ListInvoicesDto): Promise<Stripe.ApiList<Stripe.Invoice>> {
    return this.stripe.invoices.list({
      customer: dto?.customer,
      subscription: dto?.subscription,
      status: dto?.status as Stripe.InvoiceListParams.Status,
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdateInvoiceDto): Promise<Stripe.Invoice> {
    return this.stripe.invoices.update(id, {
      description: dto.description,
      metadata: dto.metadata,
    });
  }

  async finalize(id: string): Promise<Stripe.Invoice> {
    return this.stripe.invoices.finalizeInvoice(id);
  }
}
