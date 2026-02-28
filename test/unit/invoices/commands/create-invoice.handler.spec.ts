import { Test, TestingModule } from '@nestjs/testing';
import { CreateInvoiceCommand, CreateInvoiceHandler } from '../../../../src/modules/invoices/commands/create-invoice.command';
import { InvoicesService } from '../../../../src/modules/invoices/invoices.service';

describe('CreateInvoiceHandler', () => {
  let handler: CreateInvoiceHandler;
  let service: InvoicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateInvoiceHandler, { provide: InvoicesService, useValue: { create: jest.fn() } }],
    }).compile();
    handler = module.get<CreateInvoiceHandler>(CreateInvoiceHandler);
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should delegate to invoicesService.create', async () => {
    (service.create as jest.Mock).mockResolvedValue({ id: 'in_123' });
    const result = await handler.execute(new CreateInvoiceCommand({ customer: 'cus_123' }));
    expect(service.create).toHaveBeenCalledWith({ customer: 'cus_123' });
    expect(result).toEqual({ id: 'in_123' });
  });
});
