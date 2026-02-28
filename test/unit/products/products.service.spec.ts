import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from '../../../src/modules/products/products.service';
import { STRIPE_CLIENT } from '../../../src/modules/stripe/stripe.provider';

describe('ProductsService', () => {
  let service: ProductsService;
  let stripe: any;

  beforeEach(async () => {
    stripe = {
      products: {
        create: jest.fn(),
        retrieve: jest.fn(),
        list: jest.fn(),
        update: jest.fn(),
        del: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: STRIPE_CLIENT, useValue: stripe },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  describe('create', () => {
    it('should call stripe.products.create with correct params', async () => {
      const dto = { name: 'Test Product' };
      const expected = { id: 'prod_123', ...dto };
      stripe.products.create.mockResolvedValue(expected);

      const result = await service.create(dto);

      expect(stripe.products.create).toHaveBeenCalledWith({
        name: dto.name,
        description: undefined,
        active: undefined,
        metadata: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('findOne', () => {
    it('should call stripe.products.retrieve with id', async () => {
      const expected = { id: 'prod_123' };
      stripe.products.retrieve.mockResolvedValue(expected);
      const result = await service.findOne('prod_123');
      expect(stripe.products.retrieve).toHaveBeenCalledWith('prod_123');
      expect(result).toEqual(expected);
    });
  });

  describe('findAll', () => {
    it('should call stripe.products.list with params', async () => {
      const expected = { data: [{ id: 'prod_123' }], has_more: false };
      stripe.products.list.mockResolvedValue(expected);
      const result = await service.findAll({ active: true, limit: 10 });
      expect(stripe.products.list).toHaveBeenCalledWith({
        active: true,
        limit: 10,
        starting_after: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('update', () => {
    it('should call stripe.products.update with id and params', async () => {
      const dto = { name: 'Updated Product' };
      const expected = { id: 'prod_123', name: 'Updated Product' };
      stripe.products.update.mockResolvedValue(expected);
      const result = await service.update('prod_123', dto);
      expect(stripe.products.update).toHaveBeenCalledWith('prod_123', {
        name: 'Updated Product',
        description: undefined,
        active: undefined,
        metadata: undefined,
      });
      expect(result).toEqual(expected);
    });
  });

  describe('remove', () => {
    it('should call stripe.products.del with id', async () => {
      const expected = { id: 'prod_123', deleted: true };
      stripe.products.del.mockResolvedValue(expected);
      const result = await service.remove('prod_123');
      expect(stripe.products.del).toHaveBeenCalledWith('prod_123');
      expect(result).toEqual(expected);
    });
  });
});
