import { Test, TestingModule } from '@nestjs/testing';
import { ListPricesQuery, ListPricesHandler } from '../../../../src/modules/prices/queries/list-prices.query';
import { PricesService } from '../../../../src/modules/prices/prices.service';

describe('ListPricesHandler', () => {
  let handler: ListPricesHandler;
  let service: PricesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListPricesHandler, { provide: PricesService, useValue: { findAll: jest.fn() } }],
    }).compile();
    handler = module.get<ListPricesHandler>(ListPricesHandler);
    service = module.get<PricesService>(PricesService);
  });

  it('should delegate to pricesService.findAll', async () => {
    const dto = { product: 'prod_123' };
    (service.findAll as jest.Mock).mockResolvedValue({ data: [], has_more: false });
    const result = await handler.execute(new ListPricesQuery(dto));
    expect(service.findAll).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ data: [], has_more: false });
  });
});
