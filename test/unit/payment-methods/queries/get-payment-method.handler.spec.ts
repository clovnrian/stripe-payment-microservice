import { Test, TestingModule } from '@nestjs/testing';
import { GetPaymentMethodQuery, GetPaymentMethodHandler } from '../../../../src/modules/payment-methods/queries/get-payment-method.query';
import { PaymentMethodsService } from '../../../../src/modules/payment-methods/payment-methods.service';

describe('GetPaymentMethodHandler', () => {
  let handler: GetPaymentMethodHandler;
  let service: PaymentMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetPaymentMethodHandler, { provide: PaymentMethodsService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetPaymentMethodHandler>(GetPaymentMethodHandler);
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('should delegate to paymentMethodsService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    const result = await handler.execute(new GetPaymentMethodQuery('pm_123'));
    expect(service.findOne).toHaveBeenCalledWith('pm_123');
    expect(result).toEqual({ id: 'pm_123' });
  });
});
