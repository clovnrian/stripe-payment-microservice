import { Test, TestingModule } from '@nestjs/testing';
import { PricesService } from '../../../src/modules/prices/prices.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('PricesService', () => {
  let service: PricesService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      prices: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [PricesService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<PricesService>(PricesService);
  });

  it('create should call stripe.prices.create', async () => {
    const dto = { product: 'prod_123', unit_amount: 1000, currency: 'usd' };
    const expected = { id: 'price_123', ...dto };
    stripe.prices.create.mockResolvedValue(expected);
    const result = await service.create(dto);
    expect(stripe.prices.create).toHaveBeenCalledWith({
      product: 'prod_123', unit_amount: 1000, currency: 'usd',
      recurring: undefined, metadata: undefined,
    });
    expect(result).toEqual(expected);
  });

  it('findOne should call stripe.prices.retrieve', async () => {
    const expected = { id: 'price_123' };
    stripe.prices.retrieve.mockResolvedValue(expected);
    const result = await service.findOne('price_123');
    expect(stripe.prices.retrieve).toHaveBeenCalledWith('price_123');
    expect(result).toEqual(expected);
  });

  it('findAll should call stripe.prices.list', async () => {
    const expected = { data: [], has_more: false };
    stripe.prices.list.mockResolvedValue(expected);
    const result = await service.findAll({ product: 'prod_123' });
    expect(stripe.prices.list).toHaveBeenCalledWith({
      product: 'prod_123', active: undefined, limit: undefined, starting_after: undefined,
    });
    expect(result).toEqual(expected);
  });

  it('update should call stripe.prices.update', async () => {
    const dto = { nickname: 'Monthly' };
    const expected = { id: 'price_123', nickname: 'Monthly' };
    stripe.prices.update.mockResolvedValue(expected);
    const result = await service.update('price_123', dto);
    expect(stripe.prices.update).toHaveBeenCalledWith('price_123', {
      nickname: 'Monthly', active: undefined, metadata: undefined,
    });
    expect(result).toEqual(expected);
  });
});
