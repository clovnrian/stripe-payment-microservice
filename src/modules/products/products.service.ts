import { Injectable, Inject } from '@nestjs/common';
import Stripe from 'stripe';
import { STRIPE_CLIENT } from '../stripe/stripe.provider';
import { CreateProductDto, UpdateProductDto, ListProductsDto } from '../../common/dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(@Inject(STRIPE_CLIENT) private readonly stripe: Stripe) {}

  async create(dto: CreateProductDto): Promise<Stripe.Product> {
    return this.stripe.products.create({
      name: dto.name,
      description: dto.description,
      active: dto.active,
      metadata: dto.metadata,
    });
  }

  async findOne(id: string): Promise<Stripe.Product> {
    return this.stripe.products.retrieve(id);
  }

  async findAll(dto?: ListProductsDto): Promise<Stripe.ApiList<Stripe.Product>> {
    return this.stripe.products.list({
      active: dto?.active,
      limit: dto?.limit,
      starting_after: dto?.starting_after,
    });
  }

  async update(id: string, dto: UpdateProductDto): Promise<Stripe.Product> {
    return this.stripe.products.update(id, {
      name: dto.name,
      description: dto.description,
      active: dto.active,
      metadata: dto.metadata,
    });
  }

  async remove(id: string): Promise<Stripe.DeletedProduct> {
    return this.stripe.products.del(id);
  }
}
