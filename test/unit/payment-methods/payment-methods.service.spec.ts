import { Test, TestingModule } from '@nestjs/testing';
import { PaymentMethodsService } from '../../../src/modules/payment-methods/payment-methods.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('PaymentMethodsService', () => {
  let service: PaymentMethodsService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      paymentMethods: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        attach: jest.fn(),
        detach: jest.fn(),
      },
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaymentMethodsService, { provide: STRIPE_CLIENT, useValue: stripe }],
    }).compile();
    service = module.get<PaymentMethodsService>(PaymentMethodsService);
  });

  it('create should call stripe.paymentMethods.create', async () => {
    const dto = { type: 'card' };
    stripe.paymentMethods.create.mockResolvedValue({ id: 'pm_123', type: 'card' });
    const result = await service.create(dto);
    expect(stripe.paymentMethods.create).toHaveBeenCalledWith({ type: 'card', metadata: undefined });
    expect(result).toEqual({ id: 'pm_123', type: 'card' });
  });

  it('findOne should call stripe.paymentMethods.retrieve', async () => {
    stripe.paymentMethods.retrieve.mockResolvedValue({ id: 'pm_123' });
    const result = await service.findOne('pm_123');
    expect(stripe.paymentMethods.retrieve).toHaveBeenCalledWith('pm_123');
    expect(result).toEqual({ id: 'pm_123' });
  });

  it('findAll should call stripe.paymentMethods.list', async () => {
    const dto = { customer: 'cus_123' };
    stripe.paymentMethods.list.mockResolvedValue({ data: [], has_more: false });
    const result = await service.findAll(dto);
    expect(stripe.paymentMethods.list).toHaveBeenCalledWith({
      customer: 'cus_123', type: undefined, limit: undefined, starting_after: undefined,
    });
    expect(result).toEqual({ data: [], has_more: false });
  });

  it('attach should call stripe.paymentMethods.attach', async () => {
    stripe.paymentMethods.attach.mockResolvedValue({ id: 'pm_123', customer: 'cus_123' });
    const result = await service.attach('pm_123', { customer: 'cus_123' });
    expect(stripe.paymentMethods.attach).toHaveBeenCalledWith('pm_123', { customer: 'cus_123' });
    expect(result).toEqual({ id: 'pm_123', customer: 'cus_123' });
  });

  it('detach should call stripe.paymentMethods.detach', async () => {
    stripe.paymentMethods.detach.mockResolvedValue({ id: 'pm_123' });
    const result = await service.detach('pm_123');
    expect(stripe.paymentMethods.detach).toHaveBeenCalledWith('pm_123');
    expect(result).toEqual({ id: 'pm_123' });
  });
});
