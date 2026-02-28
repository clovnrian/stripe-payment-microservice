import { Test, TestingModule } from '@nestjs/testing';
import { GetCheckoutSessionQuery, GetCheckoutSessionHandler } from '../../../../src/modules/checkout/queries/get-checkout-session.query';
import { CheckoutService } from '../../../../src/modules/checkout/checkout.service';

describe('GetCheckoutSessionHandler', () => {
  let handler: GetCheckoutSessionHandler;
  let service: CheckoutService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetCheckoutSessionHandler, { provide: CheckoutService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetCheckoutSessionHandler>(GetCheckoutSessionHandler);
    service = module.get<CheckoutService>(CheckoutService);
  });

  it('should delegate to checkoutService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'cs_123' });
    const result = await handler.execute(new GetCheckoutSessionQuery('cs_123'));
    expect(service.findOne).toHaveBeenCalledWith('cs_123');
    expect(result).toEqual({ id: 'cs_123' });
  });
});
