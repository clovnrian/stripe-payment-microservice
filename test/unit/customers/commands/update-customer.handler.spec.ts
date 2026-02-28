import { Test, TestingModule } from '@nestjs/testing';
import { UpdateCustomerCommand, UpdateCustomerHandler } from '../../../../src/modules/customers/commands/update-customer.command';
import { CustomersService } from '../../../../src/modules/customers/customers.service';

describe('UpdateCustomerHandler', () => {
  let handler: UpdateCustomerHandler;
  let service: CustomersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateCustomerHandler,
        { provide: CustomersService, useValue: { update: jest.fn() } },
      ],
    }).compile();

    handler = module.get<UpdateCustomerHandler>(UpdateCustomerHandler);
    service = module.get<CustomersService>(CustomersService);
  });

  it('should delegate to customersService.update', async () => {
    const dto = { name: 'Updated' };
    const expected = { id: 'cus_123', name: 'Updated' };
    (service.update as jest.Mock).mockResolvedValue(expected);

    const result = await handler.execute(new UpdateCustomerCommand('cus_123', dto));

    expect(service.update).toHaveBeenCalledWith('cus_123', dto);
    expect(result).toEqual(expected);
  });
});
