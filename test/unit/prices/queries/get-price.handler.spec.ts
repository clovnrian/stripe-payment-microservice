import { Test, TestingModule } from '@nestjs/testing';
import { GetPriceQuery, GetPriceHandler } from '../../../../src/modules/prices/queries/get-price.query';
import { PricesService } from '../../../../src/modules/prices/prices.service';

describe('GetPriceHandler', () => {
  let handler: GetPriceHandler;
  let service: PricesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetPriceHandler, { provide: PricesService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetPriceHandler>(GetPriceHandler);
    service = module.get<PricesService>(PricesService);
  });

  it('should delegate to pricesService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'price_123' });
    const result = await handler.execute(new GetPriceQuery('price_123'));
    expect(service.findOne).toHaveBeenCalledWith('price_123');
    expect(result).toEqual({ id: 'price_123' });
  });
});
