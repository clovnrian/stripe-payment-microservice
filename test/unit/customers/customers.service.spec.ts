import { Test, TestingModule } from '@nestjs/testing';
import { CustomersService } from '../../../src/modules/customers/customers.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('CustomersService', () => {
  let service: CustomersService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      customers: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
        del: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CustomersService,
        { provide: STRIPE_CLIENT, useValue: stripe },
      ],
    }).compile();

    service = module.get<CustomersService>(CustomersService);
  });

  describe('create', () => {
    it('should call stripe.customers.create with correct params', async () => {
      const dto = { email: 'test@example.com', name: 'Test User' };
      const expected = { id: 'cus_123', ...dto };
      stripe.customers.create.mockResolvedValue(expected);

      const result = await service.create(dto);

      expect(stripe.customers.create).toHaveBeenCalledWith({
        email: dto.email,
        name: dto.name,
        description: undefined,
        metadata: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('findOne', () => {
    it('should call stripe.customers.retrieve with id', async () => {
      const expected = { id: 'cus_123', email: 'test@example.com' };
      stripe.customers.retrieve.mockResolvedValue(expected);

      const result = await service.findOne('cus_123');

      expect(stripe.customers.retrieve).toHaveBeenCalledWith('cus_123');
      expect(result).toEqual(expected);
    });
  });

  describe('findAll', () => {
    it('should call stripe.customers.list with params', async () => {
      const expected = { data: [{ id: 'cus_123' }], has_more: false };
      stripe.customers.list.mockResolvedValue(expected);

      const result = await service.findAll({ email: 'test@example.com', limit: 10 });

      expect(stripe.customers.list).toHaveBeenCalledWith({
        email: 'test@example.com',
        limit: 10,
        starting_after: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('update', () => {
    it('should call stripe.customers.update with id and params', async () => {
      const dto = { name: 'Updated Name' };
      const expected = { id: 'cus_123', name: 'Updated Name' };
      stripe.customers.update.mockResolvedValue(expected);

      const result = await service.update('cus_123', dto);

      expect(stripe.customers.update).toHaveBeenCalledWith('cus_123', {
        email: undefined,
        name: 'Updated Name',
        description: undefined,
        metadata: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('remove', () => {
    it('should call stripe.customers.del with id', async () => {
      const expected = { id: 'cus_123', deleted: true };
      stripe.customers.del.mockResolvedValue(expected);

      const result = await service.remove('cus_123');

      expect(stripe.customers.del).toHaveBeenCalledWith('cus_123');
      expect(result).toEqual(expected);
    });
  });
});
