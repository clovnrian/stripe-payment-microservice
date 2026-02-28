import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CheckoutController } from '../../../src/modules/checkout/checkout.controller';
import { CreateCheckoutSessionCommand } from '../../../src/modules/checkout/commands/create-checkout-session.command';
import { GetCheckoutSessionQuery } from '../../../src/modules/checkout/queries/get-checkout-session.query';

describe('CheckoutController', () => {
  let controller: CheckoutController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CheckoutController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<CheckoutController>(CheckoutController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('createSession dispatches CreateCheckoutSessionCommand', async () => {
    const dto = {
      line_items: [{ price: 'price_123' }],
      mode: 'payment' as const,
      success_url: 'https://example.com/success',
      cancel_url: 'https://example.com/cancel',
    };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'cs_123' });
    await controller.createSession(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreateCheckoutSessionCommand(dto));
  });

  it('findOne dispatches GetCheckoutSessionQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'cs_123' });
    await controller.findOne('cs_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetCheckoutSessionQuery('cs_123'));
  });
});
