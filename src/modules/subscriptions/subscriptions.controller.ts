import { Controller, Post, Get, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateSubscriptionDto, UpdateSubscriptionDto, ListSubscriptionsDto } from '../../common/dto/subscription.dto';
import { CreateSubscriptionCommand } from './commands/create-subscription.command';
import { UpdateSubscriptionCommand } from './commands/update-subscription.command';
import { CancelSubscriptionCommand } from './commands/cancel-subscription.command';
import { GetSubscriptionQuery } from './queries/get-subscription.query';
import { ListSubscriptionsQuery } from './queries/list-subscriptions.query';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createSubscription' })
  create(@Body() dto: CreateSubscriptionDto) {
    return this.commandBus.execute(new CreateSubscriptionCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listSubscriptions' })
  findAll(@Query() dto: ListSubscriptionsDto) {
    return this.queryBus.execute(new ListSubscriptionsQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getSubscription' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetSubscriptionQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updateSubscription' })
  update(@Param('id') id: string, @Body() dto: UpdateSubscriptionDto) {
    return this.commandBus.execute(new UpdateSubscriptionCommand(id, dto));
  }

  @Delete(':id')
  @MessagePattern({ cmd: 'cancelSubscription' })
  cancel(@Param('id') id: string) {
    return this.commandBus.execute(new CancelSubscriptionCommand(id));
  }
}
