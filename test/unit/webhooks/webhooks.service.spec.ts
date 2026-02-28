import { Test, TestingModule } from '@nestjs/testing';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ConfigService } from '@nestjs/config';
import { WebhooksService } from '../../../src/modules/webhooks/webhooks.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('WebhooksService', () => {
  let service: WebhooksService;
  let stripe: any;
  let eventEmitter: EventEmitter2;
  let configService: ConfigService;

  beforeEach(async () => {
    stripe = {
      webhooks: {
        constructEvent: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WebhooksService,
        { provide: STRIPE_CLIENT, useValue: stripe },
        { provide: EventEmitter2, useValue: { emit: jest.fn() } },
        { provide: ConfigService, useValue: { get: jest.fn() } },
      ],
    }).compile();

    service = module.get<WebhooksService>(WebhooksService);
    eventEmitter = module.get<EventEmitter2>(EventEmitter2);
    configService = module.get<ConfigService>(ConfigService);
  });

  it('should verify webhook signature and emit event', async () => {
    const payload = Buffer.from('test');
    const signature = 'sig_test';
    const event = { type: 'customer.created', data: { object: { id: 'cus_123' } } };

    (configService.get as jest.Mock).mockReturnValue('whsec_test');
    stripe.webhooks.constructEvent.mockReturnValue(event);

    const result = await service.handleWebhook(payload, signature);

    expect(configService.get).toHaveBeenCalledWith('stripe.webhookSecret');
    expect(stripe.webhooks.constructEvent).toHaveBeenCalledWith(payload, signature, 'whsec_test');
    expect(eventEmitter.emit).toHaveBeenCalledWith('stripe.customer.created', event);
    expect(result).toEqual({ received: true });
  });

  it('should throw if webhook secret is not configured', async () => {
    (configService.get as jest.Mock).mockReturnValue(undefined);

    await expect(service.handleWebhook(Buffer.from('test'), 'sig')).rejects.toThrow(
      'STRIPE_WEBHOOK_SECRET is not configured',
    );
  });
});
