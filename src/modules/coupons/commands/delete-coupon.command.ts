import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CouponsService } from '../coupons.service';

export class DeleteCouponCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(DeleteCouponCommand)
export class DeleteCouponHandler implements ICommandHandler<DeleteCouponCommand> {
  constructor(private readonly couponsService: CouponsService) {}

  async execute(command: DeleteCouponCommand) {
    return this.couponsService.remove(command.id);
  }
}
