import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { CouponsService } from '../coupons.service';

export class GetCouponQuery {
  constructor(public readonly id: string) {}
}

@QueryHandler(GetCouponQuery)
export class GetCouponHandler implements IQueryHandler<GetCouponQuery> {
  constructor(private readonly couponsService: CouponsService) {}

  async execute(query: GetCouponQuery) {
    return this.couponsService.findOne(query.id);
  }
}
