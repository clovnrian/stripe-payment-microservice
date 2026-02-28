import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateProductDto } from '../../../common/dto/product.dto';
import { ProductsService } from '../products.service';

export class CreateProductCommand {
  constructor(public readonly dto: CreateProductDto) {}
}

@CommandHandler(CreateProductCommand)
export class CreateProductHandler implements ICommandHandler<CreateProductCommand> {
  constructor(private readonly productsService: ProductsService) {}

  async execute(command: CreateProductCommand) {
    return this.productsService.create(command.dto);
  }
}
