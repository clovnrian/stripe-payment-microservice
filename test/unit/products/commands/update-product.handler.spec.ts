import { Test, TestingModule } from '@nestjs/testing';
import { UpdateProductCommand, UpdateProductHandler } from '../../../../src/modules/products/commands/update-product.command';
import { ProductsService } from '../../../../src/modules/products/products.service';

describe('UpdateProductHandler', () => {
  let handler: UpdateProductHandler;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateProductHandler,
        { provide: ProductsService, useValue: { update: jest.fn() } },
      ],
    }).compile();
    handler = module.get<UpdateProductHandler>(UpdateProductHandler);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should delegate to productsService.update', async () => {
    const dto = { name: 'Updated' };
    const expected = { id: 'prod_123', name: 'Updated' };
    (service.update as jest.Mock).mockResolvedValue(expected);
    const result = await handler.execute(new UpdateProductCommand('prod_123', dto));
    expect(service.update).toHaveBeenCalledWith('prod_123', dto);
    expect(result).toEqual(expected);
  });
});
