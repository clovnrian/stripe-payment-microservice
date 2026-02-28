import { Test, TestingModule } from '@nestjs/testing';
import { CreateCouponCommand, CreateCouponHandler } from '../../../../src/modules/coupons/commands/create-coupon.command';
import { CouponsService } from '../../../../src/modules/coupons/coupons.service';

describe('CreateCouponHandler', () => {
  let handler: CreateCouponHandler;
  let service: CouponsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateCouponHandler, { provide: CouponsService, useValue: { create: jest.fn() } }],
    }).compile();
    handler = module.get<CreateCouponHandler>(CreateCouponHandler);
    service = module.get<CouponsService>(CouponsService);
  });

  it('should delegate to couponsService.create', async () => {
    const dto = { duration: 'once' as const, percent_off: 25 };
    (service.create as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    const result = await handler.execute(new CreateCouponCommand(dto));
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'coupon_123' });
  });
});
