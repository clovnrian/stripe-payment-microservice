import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { ListCouponsDto } from '../../../common/dto/coupon.dto';
import { CouponsService } from '../coupons.service';

export class ListCouponsQuery {
  constructor(public readonly dto?: ListCouponsDto) {}
}

@QueryHandler(ListCouponsQuery)
export class ListCouponsHandler implements IQueryHandler<ListCouponsQuery> {
  constructor(private readonly couponsService: CouponsService) {}

  async execute(query: ListCouponsQuery) {
    return this.couponsService.findAll(query.dto);
  }
}
