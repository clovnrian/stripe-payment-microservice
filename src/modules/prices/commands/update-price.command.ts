import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdatePriceDto } from '../../../common/dto/price.dto';
import { PricesService } from '../prices.service';

export class UpdatePriceCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdatePriceDto,
  ) {}
}

@CommandHandler(UpdatePriceCommand)
export class UpdatePriceHandler implements ICommandHandler<UpdatePriceCommand> {
  constructor(private readonly pricesService: PricesService) {}

  async execute(command: UpdatePriceCommand) {
    return this.pricesService.update(command.id, command.dto);
  }
}
