import { Controller, Post, Get, Patch, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreatePriceDto, UpdatePriceDto, ListPricesDto } from '../../common/dto/price.dto';
import { CreatePriceCommand } from './commands/create-price.command';
import { UpdatePriceCommand } from './commands/update-price.command';
import { GetPriceQuery } from './queries/get-price.query';
import { ListPricesQuery } from './queries/list-prices.query';

@Controller('prices')
export class PricesController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createPrice' })
  create(@Body() dto: CreatePriceDto) {
    return this.commandBus.execute(new CreatePriceCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listPrices' })
  findAll(@Query() dto: ListPricesDto) {
    return this.queryBus.execute(new ListPricesQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getPrice' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetPriceQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updatePrice' })
  update(@Param('id') id: string, @Body() dto: UpdatePriceDto) {
    return this.commandBus.execute(new UpdatePriceCommand(id, dto));
  }
}
