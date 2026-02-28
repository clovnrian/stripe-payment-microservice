import { Test, TestingModule } from '@nestjs/testing';
import { ListCouponsQuery, ListCouponsHandler } from '../../../../src/modules/coupons/queries/list-coupons.query';
import { CouponsService } from '../../../../src/modules/coupons/coupons.service';

describe('ListCouponsHandler', () => {
  let handler: ListCouponsHandler;
  let service: CouponsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListCouponsHandler, { provide: CouponsService, useValue: { findAll: jest.fn() } }],
    }).compile();
    handler = module.get<ListCouponsHandler>(ListCouponsHandler);
    service = module.get<CouponsService>(CouponsService);
  });

  it('should delegate to couponsService.findAll', async () => {
    (service.findAll as jest.Mock).mockResolvedValue({ data: [], has_more: false });
    const result = await handler.execute(new ListCouponsQuery({ limit: 10 }));
    expect(service.findAll).toHaveBeenCalledWith({ limit: 10 });
    expect(result).toEqual({ data: [], has_more: false });
  });
});
