import { Test, TestingModule } from '@nestjs/testing';
import { CreateCheckoutSessionCommand, CreateCheckoutSessionHandler } from '../../../../src/modules/checkout/commands/create-checkout-session.command';
import { CheckoutService } from '../../../../src/modules/checkout/checkout.service';

describe('CreateCheckoutSessionHandler', () => {
  let handler: CreateCheckoutSessionHandler;
  let service: CheckoutService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateCheckoutSessionHandler, { provide: CheckoutService, useValue: { createSession: jest.fn() } }],
    }).compile();
    handler = module.get<CreateCheckoutSessionHandler>(CreateCheckoutSessionHandler);
    service = module.get<CheckoutService>(CheckoutService);
  });

  it('should delegate to checkoutService.createSession', async () => {
    const dto = {
      line_items: [{ price: 'price_123' }],
      mode: 'payment' as const,
      success_url: 'https://example.com/success',
      cancel_url: 'https://example.com/cancel',
    };
    (service.createSession as jest.Mock).mockResolvedValue({ id: 'cs_123' });
    const result = await handler.execute(new CreateCheckoutSessionCommand(dto));
    expect(service.createSession).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'cs_123' });
  });
});
