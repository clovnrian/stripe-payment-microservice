import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PricesController } from './prices.controller';
import { PricesService } from './prices.service';
import { CreatePriceHandler } from './commands/create-price.command';
import { UpdatePriceHandler } from './commands/update-price.command';
import { GetPriceHandler } from './queries/get-price.query';
import { ListPricesHandler } from './queries/list-prices.query';

const CommandHandlers = [CreatePriceHandler, UpdatePriceHandler];
const QueryHandlers = [GetPriceHandler, ListPricesHandler];

@Module({
  imports: [CqrsModule],
  controllers: [PricesController],
  providers: [PricesService, ...CommandHandlers, ...QueryHandlers],
  exports: [PricesService],
})
export class PricesModule {}
