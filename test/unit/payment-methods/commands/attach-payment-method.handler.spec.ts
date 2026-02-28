import { Test, TestingModule } from '@nestjs/testing';
import { AttachPaymentMethodCommand, AttachPaymentMethodHandler } from '../../../../src/modules/payment-methods/commands/attach-payment-method.command';
import { PaymentMethodsService } from '../../../../src/modules/payment-methods/payment-methods.service';

describe('AttachPaymentMethodHandler', () => {
  let handler: AttachPaymentMethodHandler;
  let service: PaymentMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AttachPaymentMethodHandler, { provide: PaymentMethodsService, useValue: { attach: jest.fn() } }],
    }).compile();
    handler = module.get<AttachPaymentMethodHandler>(AttachPaymentMethodHandler);
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('should delegate to paymentMethodsService.attach', async () => {
    const dto = { customer: 'cus_123' };
    (service.attach as jest.Mock).mockResolvedValue({ id: 'pm_123', customer: 'cus_123' });
    const result = await handler.execute(new AttachPaymentMethodCommand('pm_123', dto));
    expect(service.attach).toHaveBeenCalledWith('pm_123', dto);
    expect(result).toEqual({ id: 'pm_123', customer: 'cus_123' });
  });
});
