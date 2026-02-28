import { Controller, Post, Get, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { MessagePattern } from '@nestjs/microservices';
import { CreateCouponDto, UpdateCouponDto, ListCouponsDto } from '../../common/dto/coupon.dto';
import { CreateCouponCommand } from './commands/create-coupon.command';
import { UpdateCouponCommand } from './commands/update-coupon.command';
import { DeleteCouponCommand } from './commands/delete-coupon.command';
import { GetCouponQuery } from './queries/get-coupon.query';
import { ListCouponsQuery } from './queries/list-coupons.query';

@Controller('coupons')
export class CouponsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @MessagePattern({ cmd: 'createCoupon' })
  create(@Body() dto: CreateCouponDto) {
    return this.commandBus.execute(new CreateCouponCommand(dto));
  }

  @Get()
  @MessagePattern({ cmd: 'listCoupons' })
  findAll(@Query() dto: ListCouponsDto) {
    return this.queryBus.execute(new ListCouponsQuery(dto));
  }

  @Get(':id')
  @MessagePattern({ cmd: 'getCoupon' })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetCouponQuery(id));
  }

  @Patch(':id')
  @MessagePattern({ cmd: 'updateCoupon' })
  update(@Param('id') id: string, @Body() dto: UpdateCouponDto) {
    return this.commandBus.execute(new UpdateCouponCommand(id, dto));
  }

  @Delete(':id')
  @MessagePattern({ cmd: 'deleteCoupon' })
  remove(@Param('id') id: string) {
    return this.commandBus.execute(new DeleteCouponCommand(id));
  }
}
