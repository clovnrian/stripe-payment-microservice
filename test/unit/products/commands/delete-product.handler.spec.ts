import { Test, TestingModule } from '@nestjs/testing';
import { DeleteProductCommand, DeleteProductHandler } from '../../../../src/modules/products/commands/delete-product.command';
import { ProductsService } from '../../../../src/modules/products/products.service';

describe('DeleteProductHandler', () => {
  let handler: DeleteProductHandler;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeleteProductHandler,
        { provide: ProductsService, useValue: { remove: jest.fn() } },
      ],
    }).compile();
    handler = module.get<DeleteProductHandler>(DeleteProductHandler);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should delegate to productsService.remove', async () => {
    const expected = { id: 'prod_123', deleted: true };
    (service.remove as jest.Mock).mockResolvedValue(expected);
    const result = await handler.execute(new DeleteProductCommand('prod_123'));
    expect(service.remove).toHaveBeenCalledWith('prod_123');
    expect(result).toEqual(expected);
  });
});
