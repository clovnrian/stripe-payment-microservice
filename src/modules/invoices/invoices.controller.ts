import { Controller, Post, Get, Patch, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateInvoiceDto, UpdateInvoiceDto, ListInvoicesDto } from '../../common/dto/invoice.dto';
import { CreateInvoiceCommand } from './commands/create-invoice.command';
import { UpdateInvoiceCommand } from './commands/update-invoice.command';
import { FinalizeInvoiceCommand } from './commands/finalize-invoice.command';
import { GetInvoiceQuery } from './queries/get-invoice.query';
import { ListInvoicesQuery } from './queries/list-invoices.query';

@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createInvoice' })
  create(@Body() dto: CreateInvoiceDto) {
    return this.commandBus.execute(new CreateInvoiceCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listInvoices' })
  findAll(@Query() dto: ListInvoicesDto) {
    return this.queryBus.execute(new ListInvoicesQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getInvoice' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetInvoiceQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updateInvoice' })
  update(@Param('id') id: string, @Body() dto: UpdateInvoiceDto) {
    return this.commandBus.execute(new UpdateInvoiceCommand(id, dto));
  }

  @Post(':id/finalize')
  @MessagePattern({ cmd: 'finalizeInvoice' })
  finalize(@Param('id') id: string) {
    return this.commandBus.execute(new FinalizeInvoiceCommand(id));
  }
}
