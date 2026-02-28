import { Test, TestingModule } from '@nestjs/testing';
import { DeleteCustomerCommand, DeleteCustomerHandler } from '../../../../src/modules/customers/commands/delete-customer.command';
import { CustomersService } from '../../../../src/modules/customers/customers.service';

describe('DeleteCustomerHandler', () => {
  let handler: DeleteCustomerHandler;
  let service: CustomersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeleteCustomerHandler,
        { provide: CustomersService, useValue: { remove: jest.fn() } },
      ],
    }).compile();

    handler = module.get<DeleteCustomerHandler>(DeleteCustomerHandler);
    service = module.get<CustomersService>(CustomersService);
  });

  it('should delegate to customersService.remove', async () => {
    const expected = { id: 'cus_123', deleted: true };
    (service.remove as jest.Mock).mockResolvedValue(expected);

    const result = await handler.execute(new DeleteCustomerCommand('cus_123'));

    expect(service.remove).toHaveBeenCalledWith('cus_123');
    expect(result).toEqual(expected);
  });
});
