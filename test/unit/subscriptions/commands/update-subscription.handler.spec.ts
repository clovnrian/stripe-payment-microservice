import { Test, TestingModule } from '@nestjs/testing';
import { UpdateSubscriptionCommand, UpdateSubscriptionHandler } from '../../../../src/modules/subscriptions/commands/update-subscription.command';
import { SubscriptionsService } from '../../../../src/modules/subscriptions/subscriptions.service';

describe('UpdateSubscriptionHandler', () => {
  let handler: UpdateSubscriptionHandler;
  let service: SubscriptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateSubscriptionHandler, { provide: SubscriptionsService, useValue: { update: jest.fn() } }],
    }).compile();
    handler = module.get<UpdateSubscriptionHandler>(UpdateSubscriptionHandler);
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('should delegate to subscriptionsService.update', async () => {
    const dto = { items: [{ price: 'price_456' }] };
    (service.update as jest.Mock).mockResolvedValue({ id: 'sub_123' });
    const result = await handler.execute(new UpdateSubscriptionCommand('sub_123', dto));
    expect(service.update).toHaveBeenCalledWith('sub_123', dto);
    expect(result).toEqual({ id: 'sub_123' });
  });
});
