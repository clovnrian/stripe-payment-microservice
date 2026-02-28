import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductHandler } from './commands/create-product.command';
import { UpdateProductHandler } from './commands/update-product.command';
import { DeleteProductHandler } from './commands/delete-product.command';
import { GetProductHandler } from './queries/get-product.query';
import { ListProductsHandler } from './queries/list-products.query';

const CommandHandlers = [CreateProductHandler, UpdateProductHandler, DeleteProductHandler];
const QueryHandlers = [GetProductHandler, ListProductsHandler];

@Module({
  imports: [CqrsModule],
  controllers: [ProductsController],
  providers: [ProductsService, ...CommandHandlers, ...QueryHandlers],
  exports: [ProductsService],
})
export class ProductsModule {}
