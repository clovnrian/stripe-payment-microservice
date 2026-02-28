import { Test, TestingModule } from '@nestjs/testing';
import { ListSubscriptionsQuery, ListSubscriptionsHandler } from '../../../../src/modules/subscriptions/queries/list-subscriptions.query';
import { SubscriptionsService } from '../../../../src/modules/subscriptions/subscriptions.service';

describe('ListSubscriptionsHandler', () => {
  let handler: ListSubscriptionsHandler;
  let service: SubscriptionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListSubscriptionsHandler, { provide: SubscriptionsService, useValue: { findAll: jest.fn() } }],
    }).compile();
    handler = module.get<ListSubscriptionsHandler>(ListSubscriptionsHandler);
    service = module.get<SubscriptionsService>(SubscriptionsService);
  });

  it('should delegate to subscriptionsService.findAll', async () => {
    (service.findAll as jest.Mock).mockResolvedValue({ data: [], has_more: false });
    const result = await handler.execute(new ListSubscriptionsQuery({ customer: 'cus_123' }));
    expect(service.findAll).toHaveBeenCalledWith({ customer: 'cus_123' });
    expect(result).toEqual({ data: [], has_more: false });
  });
});
