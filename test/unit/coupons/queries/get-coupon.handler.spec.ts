import { Test, TestingModule } from '@nestjs/testing';
import { GetCouponQuery, GetCouponHandler } from '../../../../src/modules/coupons/queries/get-coupon.query';
import { CouponsService } from '../../../../src/modules/coupons/coupons.service';

describe('GetCouponHandler', () => {
  let handler: GetCouponHandler;
  let service: CouponsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetCouponHandler, { provide: CouponsService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetCouponHandler>(GetCouponHandler);
    service = module.get<CouponsService>(CouponsService);
  });

  it('should delegate to couponsService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    const result = await handler.execute(new GetCouponQuery('coupon_123'));
    expect(service.findOne).toHaveBeenCalledWith('coupon_123');
    expect(result).toEqual({ id: 'coupon_123' });
  });
});
