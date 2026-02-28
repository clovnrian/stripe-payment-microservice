import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateCheckoutSessionDto } from '../../common/dto/checkout.dto';
import { CreateCheckoutSessionCommand } from './commands/create-checkout-session.command';
import { GetCheckoutSessionQuery } from './queries/get-checkout-session.query';

@Controller('checkout')
export class CheckoutController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('sessions')
  @MessagePattern({ cmd: 'createCheckoutSession' })
  createSession(@Body() dto: CreateCheckoutSessionDto) {
    return this.commandBus.execute(new CreateCheckoutSessionCommand(dto));
  }

  @Get('sessions/:id')
  @MessagePattern({ cmd: 'getCheckoutSession' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetCheckoutSessionQuery(id));
  }
}
