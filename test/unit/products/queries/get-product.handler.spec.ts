import { Test, TestingModule } from '@nestjs/testing';
import { GetProductQuery, GetProductHandler } from '../../../../src/modules/products/queries/get-product.query';
import { ProductsService } from '../../../../src/modules/products/products.service';

describe('GetProductHandler', () => {
  let handler: GetProductHandler;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetProductHandler,
        { provide: ProductsService, useValue: { findOne: jest.fn() } },
      ],
    }).compile();
    handler = module.get<GetProductHandler>(GetProductHandler);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should delegate to productsService.findOne', async () => {
    const expected = { id: 'prod_123' };
    (service.findOne as jest.Mock).mockResolvedValue(expected);
    const result = await handler.execute(new GetProductQuery('prod_123'));
    expect(service.findOne).toHaveBeenCalledWith('prod_123');
    expect(result).toEqual(expected);
  });
});
