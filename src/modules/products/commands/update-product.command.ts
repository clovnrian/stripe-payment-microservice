import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateProductDto } from '../../../common/dto/product.dto';
import { ProductsService } from '../products.service';

export class UpdateProductCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateProductDto,
  ) {}
}

@CommandHandler(UpdateProductCommand)
export class UpdateProductHandler implements ICommandHandler<UpdateProductCommand> {
  constructor(private readonly productsService: ProductsService) {}

  async execute(command: UpdateProductCommand) {
    return this.productsService.update(command.id, command.dto);
  }
}
