import { Test, TestingModule } from '@nestjs/testing';
import { SubscriptionsService } from '../../../src/modules/subscriptions/subscriptions.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('SubscriptionsService', () => {
  let service: SubscriptionsService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      subscriptions: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
        cancel: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [SubscriptionsService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('create should call stripe.subscriptions.create', async () => {
    const dto = { customer: 'cus_123', items: [{ price: 'price_123' }] };
    const expected = { id: 'sub_123', ...dto };
    stripe.subscriptions.create.mockResolvedValue(expected);
    const result = await service.create(dto);
    expect(stripe.subscriptions.create).toHaveBeenCalledWith({
      customer: 'cus_123', items: [{ price: 'price_123' }], metadata: undefined,
    });
    expect(result).toEqual(expected);
  });

  it('findOne should call stripe.subscriptions.retrieve', async () => {
    stripe.subscriptions.retrieve.mockResolvedValue({ id: 'sub_123' });
    const result = await service.findOne('sub_123');
    expect(stripe.subscriptions.retrieve).toHaveBeenCalledWith('sub_123');
    expect(result).toEqual({ id: 'sub_123' });
  });

  it('findAll should call stripe.subscriptions.list', async () => {
    stripe.subscriptions.list.mockResolvedValue({ data: [], has_more: false });
    const result = await service.findAll({ customer: 'cus_123' });
    expect(stripe.subscriptions.list).toHaveBeenCalledWith({
      customer: 'cus_123', status: undefined, limit: undefined, starting_after: undefined,
    });
    expect(result).toEqual({ data: [], has_more: false });
  });

  it('update should call stripe.subscriptions.update', async () => {
    const dto = { items: [{ price: 'price_456' }] };
    stripe.subscriptions.update.mockResolvedValue({ id: 'sub_123' });
    const result = await service.update('sub_123', dto);
    expect(stripe.subscriptions.update).toHaveBeenCalledWith('sub_123', {
      items: [{ price: 'price_456' }], metadata: undefined,
    });
    expect(result).toEqual({ id: 'sub_123' });
  });

  it('cancel should call stripe.subscriptions.cancel', async () => {
    stripe.subscriptions.cancel.mockResolvedValue({ id: 'sub_123', status: 'canceled' });
    const result = await service.cancel('sub_123');
    expect(stripe.subscriptions.cancel).toHaveBeenCalledWith('sub_123');
    expect(result).toEqual({ id: 'sub_123', status: 'canceled' });
  });
});
