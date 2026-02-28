import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreatePriceDto } from '../../../common/dto/price.dto';
import { PricesService } from '../prices.service';

export class CreatePriceCommand {
  constructor(public readonly dto: CreatePriceDto) {}
}

@CommandHandler(CreatePriceCommand)
export class CreatePriceHandler implements ICommandHandler<CreatePriceCommand> {
  constructor(private readonly pricesService: PricesService) {}

  async execute(command: CreatePriceCommand) {
    return this.pricesService.create(command.dto);
  }
}
