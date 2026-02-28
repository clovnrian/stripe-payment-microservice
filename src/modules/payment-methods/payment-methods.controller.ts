import { Controller, Post, Get, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreatePaymentMethodDto, AttachPaymentMethodDto, ListPaymentMethodsDto } from '../../common/dto/payment-method.dto';
import { CreatePaymentMethodCommand } from './commands/create-payment-method.command';
import { AttachPaymentMethodCommand } from './commands/attach-payment-method.command';
import { DetachPaymentMethodCommand } from './commands/detach-payment-method.command';
import { GetPaymentMethodQuery } from './queries/get-payment-method.query';
import { ListPaymentMethodsQuery } from './queries/list-payment-methods.query';

@Controller('payment-methods')
export class PaymentMethodsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createPaymentMethod' })
  create(@Body() dto: CreatePaymentMethodDto) {
    return this.commandBus.execute(new CreatePaymentMethodCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listPaymentMethods' })
  findAll(@Query() dto: ListPaymentMethodsDto) {
    return this.queryBus.execute(new ListPaymentMethodsQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getPaymentMethod' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetPaymentMethodQuery(id));
  }

  @Post(':id/attach')
  @MessagePattern({ cmd: 'attachPaymentMethod' })
  attach(@Param('id') id: string, @Body() dto: AttachPaymentMethodDto) {
    return this.commandBus.execute(new AttachPaymentMethodCommand(id, dto));
  }

  @Post(':id/detach')
  @MessagePattern({ cmd: 'detachPaymentMethod' })
  detach(@Param('id') id: string) {
    return this.commandBus.execute(new DetachPaymentMethodCommand(id));
  }
}
