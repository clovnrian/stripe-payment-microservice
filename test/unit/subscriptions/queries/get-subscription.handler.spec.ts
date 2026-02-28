import { Test, TestingModule } from '@nestjs/testing';
import { GetSubscriptionQuery, GetSubscriptionHandler } from '../../../../src/modules/subscriptions/queries/get-subscription.query';
import { SubscriptionsService } from '../../../../src/modules/subscriptions/subscriptions.service';

describe('GetSubscriptionHandler', () => {
  let handler: GetSubscriptionHandler;
  let service: SubscriptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetSubscriptionHandler, { provide: SubscriptionsService, useValue: { findOne: jest.fn() } }],
    }).compile();
    handler = module.get<GetSubscriptionHandler>(GetSubscriptionHandler);
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('should delegate to subscriptionsService.findOne', async () => {
    (service.findOne as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    const result = await handler.execute(new GetSubscriptionQuery('sub_123'));
    expect(service.findOne).toHaveBeenCalledWith('sub_123');
    expect(result).toEqual({ id: 'sub_123' });
  });
});
