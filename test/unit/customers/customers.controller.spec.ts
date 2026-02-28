import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CustomersController } from '../../../src/modules/customers/customers.controller';
import { CreateCustomerCommand } from '../../../src/modules/customers/commands/create-customer.command';
import { UpdateCustomerCommand } from '../../../src/modules/customers/commands/update-customer.command';
import { DeleteCustomerCommand } from '../../../src/modules/customers/commands/delete-customer.command';
import { GetCustomerQuery } from '../../../src/modules/customers/queries/get-customer.query';
import { ListCustomersQuery } from '../../../src/modules/customers/queries/list-customers.query';

describe('CustomersController', () => {
  let controller: CustomersController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomersController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();

    controller = module.get<CustomersController>(CustomersController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  describe('create', () => {
    it('should dispatch CreateCustomerCommand', async () => {
      const dto = { email: 'test@example.com', name: 'Test' };
      const expected = { id: 'cus_123' };
      (commandBus.execute as jest.Mock).mockResolvedValue(expected);

      const result = await controller.create(dto);

      expect(commandBus.execute).toHaveBeenCalledWith(new CreateCustomerCommand(dto));
      expect(result).toEqual(expected);
    });
  });

  describe('findAll', () => {
    it('should dispatch ListCustomersQuery', async () => {
      const dto = { limit: 10 };
      const expected = { data: [] };
      (queryBus.execute as jest.Mock).mockResolvedValue(expected);

      const result = await controller.findAll(dto);

      expect(queryBus.execute).toHaveBeenCalledWith(new ListCustomersQuery(dto));
      expect(result).toEqual(expected);
    });
  });

  describe('findOne', () => {
    it('should dispatch GetCustomerQuery', async () => {
      const expected = { id: 'cus_123' };
      (queryBus.execute as jest.Mock).mockResolvedValue(expected);

      const result = await controller.findOne('cus_123');

      expect(queryBus.execute).toHaveBeenCalledWith(new GetCustomerQuery('cus_123'));
      expect(result).toEqual(expected);
    });
  });

  describe('update', () => {
    it('should dispatch UpdateCustomerCommand', async () => {
      const dto = { name: 'Updated' };
      const expected = { id: 'cus_123', name: 'Updated' };
      (commandBus.execute as jest.Mock).mockResolvedValue(expected);

      const result = await controller.update('cus_123', dto);

      expect(commandBus.execute).toHaveBeenCalledWith(new UpdateCustomerCommand('cus_123', dto));
      expect(result).toEqual(expected);
    });
  });

  describe('remove', () => {
    it('should dispatch DeleteCustomerCommand', async () => {
      const expected = { id: 'cus_123', deleted: true };
      (commandBus.execute as jest.Mock).mockResolvedValue(expected);

      const result = await controller.remove('cus_123');

      expect(commandBus.execute).toHaveBeenCalledWith(new DeleteCustomerCommand('cus_123'));
      expect(result).toEqual(expected);
    });
  });
});
