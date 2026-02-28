import { Test, TestingModule } from '@nestjs/testing';
import { CreatePaymentMethodCommand, CreatePaymentMethodHandler } from '../../../../src/modules/payment-methods/commands/create-payment-method.command';
import { PaymentMethodsService } from '../../../../src/modules/payment-methods/payment-methods.service';

describe('CreatePaymentMethodHandler', () => {
  let handler: CreatePaymentMethodHandler;
  let service: PaymentMethodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreatePaymentMethodHandler, { provide: PaymentMethodsService, useValue: { create: jest.fn() } }],
    }).compile();
    handler = module.get<CreatePaymentMethodHandler>(CreatePaymentMethodHandler);
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('should delegate to paymentMethodsService.create', async () => {
    const dto = { type: 'card' };
    (service.create as jest.Mock).mockResolvedValue({ id: 'pm_123' });
    const result = await handler.execute(new CreatePaymentMethodCommand(dto));
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'pm_123' });
  });
});
