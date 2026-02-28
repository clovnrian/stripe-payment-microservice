import { Test, TestingModule } from '@nestjs/testing';
import { GetCustomerQuery, GetCustomerHandler } from '../../../../src/modules/customers/queries/get-customer.query';
import { CustomersService } from '../../../../src/modules/customers/customers.service';

describe('GetCustomerHandler', () => {
  let handler: GetCustomerHandler;
  let service: CustomersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GetCustomerHandler,
        { provide: CustomersService, useValue: { findOne: jest.fn() } },
      ],
    }).compile();

    handler = module.get<GetCustomerHandler>(GetCustomerHandler);
    service = module.get<CustomersService>(CustomersService);
  });

  it('should delegate to customersService.findOne', async () => {
    const expected = { id: 'cus_123', email: 'test@example.com' };
    (service.findOne as jest.Mock).mockResolvedValue(expected);

    const result = await handler.execute(new GetCustomerQuery('cus_123'));

    expect(service.findOne).toHaveBeenCalledWith('cus_123');
    expect(result).toEqual(expected);
  });
});
