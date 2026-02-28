import { Controller, Post, Get, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateCustomerDto, UpdateCustomerDto, ListCustomersDto } from '../../common/dto/customer.dto';
import { CreateCustomerCommand } from './commands/create-customer.command';
import { UpdateCustomerCommand } from './commands/update-customer.command';
import { DeleteCustomerCommand } from './commands/delete-customer.command';
import { GetCustomerQuery } from './queries/get-customer.query';
import { ListCustomersQuery } from './queries/list-customers.query';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createCustomer' })
  create(@Body() dto: CreateCustomerDto) {
    return this.commandBus.execute(new CreateCustomerCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listCustomers' })
  findAll(@Query() dto: ListCustomersDto) {
    return this.queryBus.execute(new ListCustomersQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getCustomer' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetCustomerQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updateCustomer' })
  update(@Param('id') id: string, @Body() dto: UpdateCustomerDto) {
    return this.commandBus.execute(new UpdateCustomerCommand(id, dto));
  }

  @Delete(':id')
  @MessagePattern({ cmd: 'deleteCustomer' })
  remove(@Param('id') id: string) {
    return this.commandBus.execute(new DeleteCustomerCommand(id));
  }
}
