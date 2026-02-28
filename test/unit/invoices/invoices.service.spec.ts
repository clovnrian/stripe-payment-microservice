import { Test, TestingModule } from '@nestjs/testing';
import { InvoicesService } from '../../../src/modules/invoices/invoices.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('InvoicesService', () => {
  let service: InvoicesService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      invoices: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
        finalizeInvoice: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [InvoicesService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<InvoicesService>(InvoicesService);
  });

  it('create should call stripe.invoices.create', async () => {
    const dto = { customer: 'cus_123' };
    stripe.invoices.create.mockResolvedValue({ id: 'in_123' });
    const result = await service.create(dto);
    expect(stripe.invoices.create).toHaveBeenCalledWith({
      customer: 'cus_123', subscription: undefined, description: undefined, metadata: undefined,
    });
    expect(result).toEqual({ id: 'in_123' });
  });

  it('findOne should call stripe.invoices.retrieve', async () => {
    stripe.invoices.retrieve.mockResolvedValue({ id: 'in_123' });
    const result = await service.findOne('in_123');
    expect(stripe.invoices.retrieve).toHaveBeenCalledWith('in_123');
    expect(result).toEqual({ id: 'in_123' });
  });

  it('findAll should call stripe.invoices.list', async () => {
    stripe.invoices.list.mockResolvedValue({ data: [], has_more: false });
    const result = await service.findAll({ customer: 'cus_123' });
    expect(stripe.invoices.list).toHaveBeenCalledWith({
      customer: 'cus_123', subscription: undefined, status: undefined, limit: undefined, starting_after: undefined,
    });
    expect(result).toEqual({ data: [], has_more: false });
  });

  it('update should call stripe.invoices.update', async () => {
    stripe.invoices.update.mockResolvedValue({ id: 'in_123' });
    const result = await service.update('in_123', { description: 'Updated' });
    expect(stripe.invoices.update).toHaveBeenCalledWith('in_123', { description: 'Updated', metadata: undefined });
    expect(result).toEqual({ id: 'in_123' });
  });

  it('finalize should call stripe.invoices.finalizeInvoice', async () => {
    stripe.invoices.finalizeInvoice.mockResolvedValue({ id: 'in_123', status: 'open' });
    const result = await service.finalize('in_123');
    expect(stripe.invoices.finalizeInvoice).toHaveBeenCalledWith('in_123');
    expect(result).toEqual({ id: 'in_123', status: 'open' });
  });
});
