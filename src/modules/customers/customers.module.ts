import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CustomersController } from './customers.controller';
import { CustomersService } from './customers.service';
import { CreateCustomerHandler } from './commands/create-customer.command';
import { UpdateCustomerHandler } from './commands/update-customer.command';
import { DeleteCustomerHandler } from './commands/delete-customer.command';
import { GetCustomerHandler } from './queries/get-customer.query';
import { ListCustomersHandler } from './queries/list-customers.query';

const CommandHandlers = [CreateCustomerHandler, UpdateCustomerHandler, DeleteCustomerHandler];
const QueryHandlers = [GetCustomerHandler, ListCustomersHandler];

@Module({
  imports: [CqrsModule],
  controllers: [CustomersController],
  providers: [CustomersService, ...CommandHandlers, ...QueryHandlers],
  exports: [CustomersService],
})
export class CustomersModule {}
