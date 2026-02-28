import { Test, TestingModule } from '@nestjs/testing';
import { UpdateInvoiceCommand, UpdateInvoiceHandler } from '../../../../src/modules/invoices/commands/update-invoice.command';
import { InvoicesService } from '../../../../src/modules/invoices/invoices.service';

describe('UpdateInvoiceHandler', () => {
  let handler: UpdateInvoiceHandler;
  let service: InvoicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateInvoiceHandler, { provide: InvoicesService, useValue: { update: jest.fn() } }],
    }).compile();
    handler = module.get<UpdateInvoiceHandler>(UpdateInvoiceHandler);
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should delegate to invoicesService.update', async () => {
    (service.update as jest.Mock).mockResolvedValue({ id: 'in_123' });
    const result = await handler.execute(new UpdateInvoiceCommand('in_123', { description: 'Updated' }));
    expect(service.update).toHaveBeenCalledWith('in_123', { description: 'Updated' });
    expect(result).toEqual({ id: 'in_123' });
  });
});
