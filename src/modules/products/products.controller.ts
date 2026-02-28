import { Controller, Post, Get, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateProductDto, UpdateProductDto, ListProductsDto } from '../../common/dto/product.dto';
import { CreateProductCommand } from './commands/create-product.command';
import { UpdateProductCommand } from './commands/update-product.command';
import { DeleteProductCommand } from './commands/delete-product.command';
import { GetProductQuery } from './queries/get-product.query';
import { ListProductsQuery } from './queries/list-products.query';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createProduct' })
  create(@Body() dto: CreateProductDto) {
    return this.commandBus.execute(new CreateProductCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listProducts' })
  findAll(@Query() dto: ListProductsDto) {
    return this.queryBus.execute(new ListProductsQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getProduct' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetProductQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updateProduct' })
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.commandBus.execute(new UpdateProductCommand(id, dto));
  }

  @Delete(':id')
  @MessagePattern({ cmd: 'deleteProduct' })
  remove(@Param('id') id: string) {
    return this.commandBus.execute(new DeleteProductCommand(id));
  }
}
