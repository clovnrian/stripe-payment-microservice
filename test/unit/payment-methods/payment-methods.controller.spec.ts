import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { PaymentMethodsController } from '../../../src/modules/payment-methods/payment-methods.controller';
import { CreatePaymentMethodCommand } from '../../../src/modules/payment-methods/commands/create-payment-method.command';
import { AttachPaymentMethodCommand } from '../../../src/modules/payment-methods/commands/attach-payment-method.command';
import { DetachPaymentMethodCommand } from '../../../src/modules/payment-methods/commands/detach-payment-method.command';
import { GetPaymentMethodQuery } from '../../../src/modules/payment-methods/queries/get-payment-method.query';
import { ListPaymentMethodsQuery } from '../../../src/modules/payment-methods/queries/list-payment-methods.query';

describe('PaymentMethodsController', () => {
  let controller: PaymentMethodsController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaymentMethodsController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<PaymentMethodsController>(PaymentMethodsController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create dispatches CreatePaymentMethodCommand', async () => {
    const dto = { type: 'card' };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreatePaymentMethodCommand(dto));
  });

  it('findAll dispatches ListPaymentMethodsQuery', async () => {
    const dto = { customer: 'cus_123' };
    (queryBus.execute as jest.Mock).mockResolvedValue({ data: [] });
    await controller.findAll(dto);
    expect(queryBus.execute).toHaveBeenCalledWith(new ListPaymentMethodsQuery(dto));
  });

  it('findOne dispatches GetPaymentMethodQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    await controller.findOne('pm_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetPaymentMethodQuery('pm_123'));
  });

  it('attach dispatches AttachPaymentMethodCommand', async () => {
    const dto = { customer: 'cus_123' };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    await controller.attach('pm_123', dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new AttachPaymentMethodCommand('pm_123', dto));
  });

  it('detach dispatches DetachPaymentMethodCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    await controller.detach('pm_123');
    expect(commandBus.execute).toHaveBeenCalledWith(new DetachPaymentMethodCommand('pm_123'));
  });
});
