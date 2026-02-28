import { Test, TestingModule } from '@nestjs/testing';
import { FinalizeInvoiceCommand, FinalizeInvoiceHandler } from '../../../../src/modules/invoices/commands/finalize-invoice.command';
import { InvoicesService } from '../../../../src/modules/invoices/invoices.service';

describe('FinalizeInvoiceHandler', () => {
  let handler: FinalizeInvoiceHandler;
  let service: InvoicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FinalizeInvoiceHandler, { provide: InvoicesService, useValue: { finalize: jest.fn() } }],
    }).compile();
    handler = module.get<FinalizeInvoiceHandler>(FinalizeInvoiceHandler);
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should delegate to invoicesService.finalize', async () => {
    (service.finalize as jest.Mock).mockResolvedValue({ id: 'in_123', status: 'open' });
    const result = await handler.execute(new FinalizeInvoiceCommand('in_123'));
    expect(service.finalize).toHaveBeenCalledWith('in_123');
    expect(result).toEqual({ id: 'in_123', status: 'open' });
  });
});
