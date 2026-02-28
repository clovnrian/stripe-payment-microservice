import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CouponsController } from './coupons.controller';
import { CouponsService } from './coupons.service';
import { CreateCouponHandler } from './commands/create-coupon.command';
import { UpdateCouponHandler } from './commands/update-coupon.command';
import { DeleteCouponHandler } from './commands/delete-coupon.command';
import { GetCouponHandler } from './queries/get-coupon.query';
import { ListCouponsHandler } from './queries/list-coupons.query';

const CommandHandlers = [CreateCouponHandler, UpdateCouponHandler, DeleteCouponHandler];
const QueryHandlers = [GetCouponHandler, ListCouponsHandler];

@Module({
  imports: [CqrsModule],
  controllers: [CouponsController],
  providers: [CouponsService, ...CommandHandlers, ...QueryHandlers],
  exports: [CouponsService],
})
export class CouponsModule {}
