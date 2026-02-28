import { Test, TestingModule } from '@nestjs/testing';
import { ListPaymentMethodsQuery, ListPaymentMethodsHandler } from '../../../../src/modules/payment-methods/queries/list-payment-methods.query';
import { PaymentMethodsService } from '../../../../src/modules/payment-methods/payment-methods.service';

describe('ListPaymentMethodsHandler', () => {
  let handler: ListPaymentMethodsHandler;
  let service: PaymentMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListPaymentMethodsHandler, { provide: PaymentMethodsService, useValue: { findAll: jest.fn() } }],
    }).compile();
    handler = module.get<ListPaymentMethodsHandler>(ListPaymentMethodsHandler);
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('should delegate to paymentMethodsService.findAll', async () => {
    const dto = { customer: 'cus_123' };
    (service.findAll as jest.Mock).mockResolvedValue({ data: [], has_more: false });
    const result = await handler.execute(new ListPaymentMethodsQuery(dto));
    expect(service.findAll).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ data: [], has_more: false });
  });
});
