import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateCouponDto } from '../../../common/dto/coupon.dto';
import { CouponsService } from '../coupons.service';

export class CreateCouponCommand {
  constructor(public readonly dto: CreateCouponDto) {}
}

@CommandHandler(CreateCouponCommand)
export class CreateCouponHandler implements ICommandHandler<CreateCouponCommand> {
  constructor(private readonly couponsService: CouponsService) {}

  async execute(command: CreateCouponCommand) {
    return this.couponsService.create(command.dto);
  }
}
