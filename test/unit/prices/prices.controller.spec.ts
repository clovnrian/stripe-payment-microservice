import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { PricesController } from '../../../src/modules/prices/prices.controller';
import { CreatePriceCommand } from '../../../src/modules/prices/commands/create-price.command';
import { UpdatePriceCommand } from '../../../src/modules/prices/commands/update-price.command';
import { GetPriceQuery } from '../../../src/modules/prices/queries/get-price.query';
import { ListPricesQuery } from '../../../src/modules/prices/queries/list-prices.query';

describe('PricesController', () => {
  let controller: PricesController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PricesController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<PricesController>(PricesController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create dispatches CreatePriceCommand', async () => {
    const dto = { product: 'prod_123', unit_amount: 1000, currency: 'usd' };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'price_123' });
    await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreatePriceCommand(dto));
  });

  it('findAll dispatches ListPricesQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ data: [] });
    await controller.findAll({});
    expect(queryBus.execute).toHaveBeenCalledWith(new ListPricesQuery({}));
  });

  it('findOne dispatches GetPriceQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'price_123' });
    await controller.findOne('price_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetPriceQuery('price_123'));
  });

  it('update dispatches UpdatePriceCommand', async () => {
    const dto = { nickname: 'Monthly' };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'price_123' });
    await controller.update('price_123', dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new UpdatePriceCommand('price_123', dto));
  });
});
