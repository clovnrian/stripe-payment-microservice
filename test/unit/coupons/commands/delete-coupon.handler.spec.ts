import { Test, TestingModule } from '@nestjs/testing';
import { DeleteCouponCommand, DeleteCouponHandler } from '../../../../src/modules/coupons/commands/delete-coupon.command';
import { CouponsService } from '../../../../src/modules/coupons/coupons.service';

describe('DeleteCouponHandler', () => {
  let handler: DeleteCouponHandler;
  let service: CouponsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DeleteCouponHandler, { provide: CouponsService, useValue: { remove: jest.fn() } }],
    }).compile();
    handler = module.get<DeleteCouponHandler>(DeleteCouponHandler);
    service = module.get<CouponsService>(CouponsService);
  });

  it('should delegate to couponsService.remove', async () => {
    (service.remove as jest.Mock).mockResolvedValue({ id: 'coupon_123', deleted: true });
    const result = await handler.execute(new DeleteCouponCommand('coupon_123'));
    expect(service.remove).toHaveBeenCalledWith('coupon_123');
    expect(result).toEqual({ id: 'coupon_123', deleted: true });
  });
});
