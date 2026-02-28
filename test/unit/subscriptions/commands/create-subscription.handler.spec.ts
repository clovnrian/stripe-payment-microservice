import { Test, TestingModule } from '@nestjs/testing';
import { CreateSubscriptionCommand, CreateSubscriptionHandler } from '../../../../src/modules/subscriptions/commands/create-subscription.command';
import { SubscriptionsService } from '../../../../src/modules/subscriptions/subscriptions.service';

describe('CreateSubscriptionHandler', () => {
  let handler: CreateSubscriptionHandler;
  let service: SubscriptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateSubscriptionHandler, { provide: SubscriptionsService, useValue: { create: jest.fn() } }],
    }).compile();
    handler = module.get<CreateSubscriptionHandler>(CreateSubscriptionHandler);
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('should delegate to subscriptionsService.create', async () => {
    const dto = { customer: 'cus_123', items: [{ price: 'price_123' }] };
    (service.create as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    const result = await handler.execute(new CreateSubscriptionCommand(dto));
    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'sub_123' });
  });
});
