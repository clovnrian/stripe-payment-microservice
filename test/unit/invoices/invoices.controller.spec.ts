import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { InvoicesController } from '../../../src/modules/invoices/invoices.controller';
import { CreateInvoiceCommand } from '../../../src/modules/invoices/commands/create-invoice.command';
import { UpdateInvoiceCommand } from '../../../src/modules/invoices/commands/update-invoice.command';
import { FinalizeInvoiceCommand } from '../../../src/modules/invoices/commands/finalize-invoice.command';
import { GetInvoiceQuery } from '../../../src/modules/invoices/queries/get-invoice.query';
import { ListInvoicesQuery } from '../../../src/modules/invoices/queries/list-invoices.query';

describe('InvoicesController', () => {
  let controller: InvoicesController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InvoicesController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<InvoicesController>(InvoicesController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create dispatches CreateInvoiceCommand', async () => {
    const dto = { customer: 'cus_123' };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'in_123' });
    await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreateInvoiceCommand(dto));
  });

  it('findAll dispatches ListInvoicesQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ data: [] });
    await controller.findAll({});
    expect(queryBus.execute).toHaveBeenCalledWith(new ListInvoicesQuery({}));
  });

  it('findOne dispatches GetInvoiceQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'in_123' });
    await controller.findOne('in_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetInvoiceQuery('in_123'));
  });

  it('update dispatches UpdateInvoiceCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'in_123' });
    await controller.update('in_123', { description: 'Updated' });
    expect(commandBus.execute).toHaveBeenCalledWith(new UpdateInvoiceCommand('in_123', { description: 'Updated' }));
  });

  it('finalize dispatches FinalizeInvoiceCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'in_123' });
    await controller.finalize('in_123');
    expect(commandBus.execute).toHaveBeenCalledWith(new FinalizeInvoiceCommand('in_123'));
  });
});
