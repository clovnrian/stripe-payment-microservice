import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ProductsController } from '../../../src/modules/products/products.controller';
import { CreateProductCommand } from '../../../src/modules/products/commands/create-product.command';
import { UpdateProductCommand } from '../../../src/modules/products/commands/update-product.command';
import { DeleteProductCommand } from '../../../src/modules/products/commands/delete-product.command';
import { GetProductQuery } from '../../../src/modules/products/queries/get-product.query';
import { ListProductsQuery } from '../../../src/modules/products/queries/list-products.query';

describe('ProductsController', () => {
  let controller: ProductsController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create should dispatch CreateProductCommand', async () => {
    const dto = { name: 'Test' };
    const expected = { id: 'prod_123' };
    (commandBus.execute as jest.Mock).mockResolvedValue(expected);
    const result = await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreateProductCommand(dto));
    expect(result).toEqual(expected);
  });

  it('findAll should dispatch ListProductsQuery', async () => {
    const dto = { limit: 10 };
    const expected = { data: [] };
    (queryBus.execute as jest.Mock).mockResolvedValue(expected);
    const result = await controller.findAll(dto);
    expect(queryBus.execute).toHaveBeenCalledWith(new ListProductsQuery(dto));
    expect(result).toEqual(expected);
  });

  it('findOne should dispatch GetProductQuery', async () => {
    const expected = { id: 'prod_123' };
    (queryBus.execute as jest.Mock).mockResolvedValue(expected);
    const result = await controller.findOne('prod_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetProductQuery('prod_123'));
    expect(result).toEqual(expected);
  });

  it('update should dispatch UpdateProductCommand', async () => {
    const dto = { name: 'Updated' };
    const expected = { id: 'prod_123', name: 'Updated' };
    (commandBus.execute as jest.Mock).mockResolvedValue(expected);
    const result = await controller.update('prod_123', dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new UpdateProductCommand('prod_123', dto));
    expect(result).toEqual(expected);
  });

  it('remove should dispatch DeleteProductCommand', async () => {
    const expected = { id: 'prod_123', deleted: true };
    (commandBus.execute as jest.Mock).mockResolvedValue(expected);
    const result = await controller.remove('prod_123');
    expect(commandBus.execute).toHaveBeenCalledWith(new DeleteProductCommand('prod_123'));
    expect(result).toEqual(expected);
  });
});
