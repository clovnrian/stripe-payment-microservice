import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateCustomerDto, UpdateCustomerDto, ListCustomersDto } from '../../common/dto/customer.dto';

@Injectable()
export class CustomersService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreateCustomerDto): Promise<Stripe.Customer> {
    return this.stripe.customers.create({
      email: dto.email,
      name: dto.name,
      description: dto.description,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Customer> {
    return this.stripe.customers.retrieve(id) as Promise<Stripe.Customer>;
  }

  async findAll(dto?: ListCustomersDto): Promise<Stripe.ApiList<Stripe.Customer>> {
    return this.stripe.customers.list({
      email: dto?.email,
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdateCustomerDto): Promise<Stripe.Customer> {
    return this.stripe.customers.update(id, {
      email: dto.email,
      name: dto.name,
      description: dto.description,
      metadata: dto.metadata,
    });
  }

  async remove(id: string): Promise<Stripe.DeletedCustomer> {
    return this.stripe.customers.del(id);
  }
}
