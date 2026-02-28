import { Test, TestingModule } from '@nestjs/testing';
import { CreateProductCommand, CreateProductHandler } from '../../../../src/modules/products/commands/create-product.command';
import { ProductsService } from '../../../../src/modules/products/products.service';

describe('CreateProductHandler', () => {
  let handler: CreateProductHandler;
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateProductHandler,
        { provide: ProductsService, useValue: { create: jest.fn() } },
      ],
    }).compile();
    handler = module.get<CreateProductHandler>(CreateProductHandler);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should delegate to productsService.create', async () => {
    const dto = { name: 'Test' };
    const expected = { id: 'prod_123' };
    (service.create as jest.Mock).mockResolvedValue(expected);
    const result = await handler.execute(new CreateProductCommand(dto));
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });
});
