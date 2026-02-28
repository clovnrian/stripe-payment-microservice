import { Test, TestingModule } from '@nestjs/testing';
import { ListCustomersQuery, ListCustomersHandler } from '../../../../src/modules/customers/queries/list-customers.query';
import { CustomersService } from '../../../../src/modules/customers/customers.service';

describe('ListCustomersHandler', () => {
  let handler: ListCustomersHandler;
  let service: CustomersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ListCustomersHandler,
        { provide: CustomersService, useValue: { findAll: jest.fn() } },
      ],
    }).compile();

    handler = module.get<ListCustomersHandler>(ListCustomersHandler);
    service = module.get<CustomersService>(CustomersService);
  });

  it('should delegate to customersService.findAll', async () => {
    const dto = { limit: 10 };
    const expected = { data: [{ id: 'cus_123' }], has_more: false };
    (service.findAll as jest.Mock).mockResolvedValue(expected);

    const result = await handler.execute(new ListCustomersQuery(dto));

    expect(service.findAll).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expected);
  });
});
