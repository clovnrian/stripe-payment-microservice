import { Test, TestingModule } from '@nestjs/testing';
import { DetachPaymentMethodCommand, DetachPaymentMethodHandler } from '../../../../src/modules/payment-methods/commands/detach-payment-method.command';
import { PaymentMethodsService } from '../../../../src/modules/payment-methods/payment-methods.service';

describe('DetachPaymentMethodHandler', () => {
  let handler: DetachPaymentMethodHandler;
  let service: PaymentMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DetachPaymentMethodHandler, { provide: PaymentMethodsService, useValue: { detach: jest.fn() } }],
    }).compile();
    handler = module.get<DetachPaymentMethodHandler>(DetachPaymentMethodHandler);
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('should delegate to paymentMethodsService.detach', async () => {
    (service.detach as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    const result = await handler.execute(new DetachPaymentMethodCommand('pm_123'));
    expect(service.detach).toHaveBeenCalledWith('pm_123');
    expect(result).toEqual({ id: 'pm_123' });
  });
});
