import { Test, TestingModule } from '@nestjs/testing';
import { GetInvoiceQuery, GetInvoiceHandler } from '../../../../src/modules/invoices/queries/get-invoice.query';
import { InvoicesService } from '../../../../src/modules/invoices/invoices.service';

describe('GetInvoiceHandler', () => {
  let handler: GetInvoiceHandler;
  let service: InvoicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetInvoiceHandler, { provide: InvoicesService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetInvoiceHandler>(GetInvoiceHandler);
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should delegate to invoicesService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'in_123' });
    const result = await handler.execute(new GetInvoiceQuery('in_123'));
    expect(service.findOne).toHaveBeenCalledWith('in_123');
    expect(result).toEqual({ id: 'in_123' });
  });
});
