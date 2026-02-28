import { Test, TestingModule } from '@nestjs/testing';
import { CouponsService } from '../../../src/modules/coupons/coupons.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('CouponsService', () => {
  let service: CouponsService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      coupons: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
        del: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [CouponsService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<CouponsService>(CouponsService);
  });

  it('create should call stripe.coupons.create', async () => {
    const dto = { duration: 'once' as const, percent_off: 25 };
    const expected = { id: 'coupon_123', ...dto };
    stripe.coupons.create.mockResolvedValue(expected);
    const result = await service.create(dto);
    expect(stripe.coupons.create).toHaveBeenCalledWith({
      percent_off: 25, amount_off: undefined, currency: undefined,
      duration: 'once', duration_in_months: undefined, name: undefined, metadata: undefined,
    });
    expect(result).toEqual(expected);
  });

  it('findOne should call stripe.coupons.retrieve', async () => {
    stripe.coupons.retrieve.mockResolvedValue({ id: 'coupon_123' });
    const result = await service.findOne('coupon_123');
    expect(stripe.coupons.retrieve).toHaveBeenCalledWith('coupon_123');
    expect(result).toEqual({ id: 'coupon_123' });
  });

  it('findAll should call stripe.coupons.list', async () => {
    stripe.coupons.list.mockResolvedValue({ data: [], has_more: false });
    const result = await service.findAll({ limit: 10 });
    expect(stripe.coupons.list).toHaveBeenCalledWith({ limit: 10, starting_after: undefined });
    expect(result).toEqual({ data: [], has_more: false });
  });

  it('update should call stripe.coupons.update', async () => {
    const dto = { name: 'Updated' };
    stripe.coupons.update.mockResolvedValue({ id: 'coupon_123', name: 'Updated' });
    const result = await service.update('coupon_123', dto);
    expect(stripe.coupons.update).toHaveBeenCalledWith('coupon_123', { name: 'Updated', metadata: undefined });
    expect(result).toEqual({ id: 'coupon_123', name: 'Updated' });
  });

  it('remove should call stripe.coupons.del', async () => {
    stripe.coupons.del.mockResolvedValue({ id: 'coupon_123', deleted: true });
    const result = await service.remove('coupon_123');
    expect(stripe.coupons.del).toHaveBeenCalledWith('coupon_123');
    expect(result).toEqual({ id: 'coupon_123', deleted: true });
  });
});
