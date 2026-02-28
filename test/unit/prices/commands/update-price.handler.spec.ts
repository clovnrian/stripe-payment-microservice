import { Test, TestingModule } from '@nestjs/testing';
import { UpdatePriceCommand, UpdatePriceHandler } from '../../../../src/modules/prices/commands/update-price.command';
import { PricesService } from '../../../../src/modules/prices/prices.service';

describe('UpdatePriceHandler', () => {
  let handler: UpdatePriceHandler;
  let service: PricesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdatePriceHandler, { provide: PricesService, useValue: { update: jest.fn() } }],
    }).compile();
    handler = module.get<UpdatePriceHandler>(UpdatePriceHandler);
    service = module.get<PricesService>(PricesService);
  });

  it('should delegate to pricesService.update', async () => {
    const dto = { nickname: 'Monthly' };
    (service.update as jest.Mock).mockResolvedValue({ id: 'price_123' });
    const result = await handler.execute(new UpdatePriceCommand('price_123', dto));
    expect(service.update).toHaveBeenCalledWith('price_123', dto);
    expect(result).toEqual({ id: 'price_123' });
  });
});
