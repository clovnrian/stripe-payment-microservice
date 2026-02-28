import { Test, TestingModule } from '@nestjs/testing';
import { CreateCustomerCommand, CreateCustomerHandler } from '../../../../src/modules/customers/commands/create-customer.command';
import { CustomersService } from '../../../../src/modules/customers/customers.service';

describe('CreateCustomerHandler', () => {
  let handler: CreateCustomerHandler;
  let service: CustomersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateCustomerHandler,
        { provide: CustomersService, useValue: { create: jest.fn() } },
      ],
    }).compile();

    handler = module.get<CreateCustomerHandler>(CreateCustomerHandler);
    service = module.get<CustomersService>(CustomersService);
  });

  it('should delegate to customersService.create', async () => {
    const dto = { email: 'test@example.com', name: 'Test' };
    const expected = { id: 'cus_123' };
    (service.create as jest.Mock).mockResolvedValue(expected);

    const result = await handler.execute(new CreateCustomerCommand(dto));

    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });
});
