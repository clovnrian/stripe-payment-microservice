import { Test, TestingModule } from '@nestjs/testing';
import { ListInvoicesQuery, ListInvoicesHandler } from '../../../../src/modules/invoices/queries/list-invoices.query';
import { InvoicesService } from '../../../../src/modules/invoices/invoices.service';

describe('ListInvoicesHandler', () => {
  let handler: ListInvoicesHandler;
  let service: InvoicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListInvoicesHandler, { provide: InvoicesService, useValue: { findAll: jest.fn() } }],
    }).compile();
    handler = module.get<ListInvoicesHandler>(ListInvoicesHandler);
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should delegate to invoicesService.findAll', async () => {
    (service.findAll as jest.Mock).mockResolvedValue({ data: [], has_more: false });
    const result = await handler.execute(new ListInvoicesQuery({ customer: 'cus_123' }));
    expect(service.findAll).toHaveBeenCalledWith({ customer: 'cus_123' });
    expect(result).toEqual({ data: [], has_more: false });
  });
});
