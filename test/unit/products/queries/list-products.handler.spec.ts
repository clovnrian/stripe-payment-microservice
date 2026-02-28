import { Test, TestingModule } from '@nestjs/testing';
import { ListProductsQuery, ListProductsHandler } from '../../../../src/modules/products/queries/list-products.query';
import { ProductsService } from '../../../../src/modules/products/products.service';

describe('ListProductsHandler', () => {
  let handler: ListProductsHandler;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ListProductsHandler,
        { provide: ProductsService, useValue: { findAll: jest.fn() } },
      ],
    }).compile();
    handler = module.get<ListProductsHandler>(ListProductsHandler);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should delegate to productsService.findAll', async () => {
    const dto = { active: true };
    const expected = { data: [{ id: 'prod_123' }], has_more: false };
    (service.findAll as jest.Mock).mockResolvedValue(expected);
    const result = await handler.execute(new ListProductsQuery(dto));
    expect(service.findAll).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });
});
