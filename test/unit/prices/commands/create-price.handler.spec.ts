import { Test, TestingModule } from '@nestjs/testing';
import { CreatePriceCommand, CreatePriceHandler } from '../../../../src/modules/prices/commands/create-price.command';
import { PricesService } from '../../../../src/modules/prices/prices.service';

describe('CreatePriceHandler', () => {
  let handler: CreatePriceHandler;
  let service: PricesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreatePriceHandler, { provide: PricesService, useValue: { create: jest.fn() } }],
    }).compile();
    handler = module.get<CreatePriceHandler>(CreatePriceHandler);
    service = module.get<PricesService>(PricesService);
  });

  it('should delegate to pricesService.create', async () => {
    const dto = { product: 'prod_123', unit_amount: 1000, currency: 'usd' };
    (service.create as jest.Mock).mockResolvedValue({ id: 'price_123' });
    const result = await handler.execute(new CreatePriceCommand(dto));
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'price_123' });
  });
});
