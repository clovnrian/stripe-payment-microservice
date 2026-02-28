import { Test, TestingModule } from '@nestjs/testing';
import { CancelSubscriptionCommand, CancelSubscriptionHandler } from '../../../../src/modules/subscriptions/commands/cancel-subscription.command';
import { SubscriptionsService } from '../../../../src/modules/subscriptions/subscriptions.service';

describe('CancelSubscriptionHandler', () => {
  let handler: CancelSubscriptionHandler;
  let service: SubscriptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CancelSubscriptionHandler, { provide: SubscriptionsService, useValue: { cancel: jest.fn() } }],
    }).compile();
    handler = module.get<CancelSubscriptionHandler>(CancelSubscriptionHandler);
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('should delegate to subscriptionsService.cancel', async () => {
    (service.cancel as jest.Mock).mockResolvedValue({ id: 'sub_123', status: 'canceled' });
    const result = await handler.execute(new CancelSubscriptionCommand('sub_123'));
    expect(service.cancel).toHaveBeenCalledWith('sub_123');
    expect(result).toEqual({ id: 'sub_123', status: 'canceled' });
  });
});
