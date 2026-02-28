import { Test, TestingModule } from '@nestjs/testing';
import { UpdateCouponCommand, UpdateCouponHandler } from '../../../../src/modules/coupons/commands/update-coupon.command';
import { CouponsService } from '../../../../src/modules/coupons/coupons.service';

describe('UpdateCouponHandler', () => {
  let handler: UpdateCouponHandler;
  let service: CouponsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateCouponHandler, { provide: CouponsService, useValue: { update: jest.fn() } }],
    }).compile();
    handler = module.get<UpdateCouponHandler>(UpdateCouponHandler);
    service = module.get<CouponsService>(CouponsService);
  });

  it('should delegate to couponsService.update', async () => {
    (service.update as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    const result = await handler.execute(new UpdateCouponCommand('coupon_123', { name: 'Updated' }));
    expect(service.update).toHaveBeenCalledWith('coupon_123', { name: 'Updated' });
    expect(result).toEqual({ id: 'coupon_123' });
  });
});
