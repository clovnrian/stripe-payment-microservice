import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateCouponDto } from '../../../common/dto/coupon.dto';
import { CouponsService } from '../coupons.service';

export class UpdateCouponCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateCouponDto,
  ) {}
}

@CommandHandler(UpdateCouponCommand)
export class UpdateCouponHandler implements ICommandHandler<UpdateCouponCommand> {
  constructor(private readonly couponsService: CouponsService) {}

  async execute(command: UpdateCouponCommand) {
    return this.couponsService.update(command.id, command.dto);
  }
}
