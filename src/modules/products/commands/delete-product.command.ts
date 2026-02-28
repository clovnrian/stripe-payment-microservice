import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { ProductsService } from '../products.service';

export class DeleteProductCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(DeleteProductCommand)
export class DeleteProductHandler implements ICommandHandler<DeleteProductCommand> {
  constructor(private readonly productsService: ProductsService) {}

  async execute(command: DeleteProductCommand) {
    return this.productsService.remove(command.id);
  }
}
