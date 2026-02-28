import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { SubscriptionsController } from '../../../src/modules/subscriptions/subscriptions.controller';
import { CreateSubscriptionCommand } from '../../../src/modules/subscriptions/commands/create-subscription.command';
import { UpdateSubscriptionCommand } from '../../../src/modules/subscriptions/commands/update-subscription.command';
import { CancelSubscriptionCommand } from '../../../src/modules/subscriptions/commands/cancel-subscription.command';
import { GetSubscriptionQuery } from '../../../src/modules/subscriptions/queries/get-subscription.query';
import { ListSubscriptionsQuery } from '../../../src/modules/subscriptions/queries/list-subscriptions.query';

describe('SubscriptionsController', () => {
  let controller: SubscriptionsController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SubscriptionsController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<SubscriptionsController>(SubscriptionsController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create dispatches CreateSubscriptionCommand', async () => {
    const dto = { customer: 'cus_123', items: [{ price: 'price_123' }] };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreateSubscriptionCommand(dto));
  });

  it('findAll dispatches ListSubscriptionsQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ data: [] });
    await controller.findAll({});
    expect(queryBus.execute).toHaveBeenCalledWith(new ListSubscriptionsQuery({}));
  });

  it('findOne dispatches GetSubscriptionQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    await controller.findOne('sub_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetSubscriptionQuery('sub_123'));
  });

  it('update dispatches UpdateSubscriptionCommand', async () => {
    const dto = { items: [{ price: 'price_456' }] };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    await controller.update('sub_123', dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new UpdateSubscriptionCommand('sub_123', dto));
  });

  it('cancel dispatches CancelSubscriptionCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'sub_123', status: 'canceled' });
    await controller.cancel('sub_123');
    expect(commandBus.execute).toHaveBeenCalledWith(new CancelSubscriptionCommand('sub_123'));
  });
});
