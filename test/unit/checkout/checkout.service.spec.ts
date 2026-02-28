import { Test, TestingModule } from '@nestjs/testing';
import { CheckoutService } from '../../../src/modules/checkout/checkout.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('CheckoutService', () => {
  let service: CheckoutService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      checkout: {
        sessions: {
          create: jest.fn(),
          retrieve: jest.fn(),
        },
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [CheckoutService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<CheckoutService>(CheckoutService);
  });

  it('createSession should call stripe.checkout.sessions.create', async () => {
    const dto = {
      line_items: [{ price: 'price_123', quantity: 1 }],
      mode: 'payment' as const,
      success_url: 'https://example.com/success',
      cancel_url: 'https://example.com/cancel',
    };
    stripe.checkout.sessions.create.mockResolvedValue({ id: 'cs_123' });
    const result = await service.createSession(dto);
    expect(stripe.checkout.sessions.create).toHaveBeenCalledWith({
      line_items: dto.line_items, mode: 'payment',
      success_url: 'https://example.com/success', cancel_url: 'https://example.com/cancel',
      customer: undefined, metadata: undefined,
    });
    expect(result).toEqual({ id: 'cs_123' });
  });

  it('findOne should call stripe.checkout.sessions.retrieve', async () => {
    stripe.checkout.sessions.retrieve.mockResolvedValue({ id: 'cs_123' });
    const result = await service.findOne('cs_123');
    expect(stripe.checkout.sessions.retrieve).toHaveBeenCalledWith('cs_123');
    expect(result).toEqual({ id: 'cs_123' });
  });
});
