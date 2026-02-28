import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CouponsController } from '../../../src/modules/coupons/coupons.controller';
import { CreateCouponCommand } from '../../../src/modules/coupons/commands/create-coupon.command';
import { UpdateCouponCommand } from '../../../src/modules/coupons/commands/update-coupon.command';
import { DeleteCouponCommand } from '../../../src/modules/coupons/commands/delete-coupon.command';
import { GetCouponQuery } from '../../../src/modules/coupons/queries/get-coupon.query';
import { ListCouponsQuery } from '../../../src/modules/coupons/queries/list-coupons.query';

describe('CouponsController', () => {
  let controller: CouponsController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CouponsController],
      providers: [
        { provide: CommandBus, useValue: { execute: jest.fn() } },
        { provide: QueryBus, useValue: { execute: jest.fn() } },
      ],
    }).compile();
    controller = module.get<CouponsController>(CouponsController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  it('create dispatches CreateCouponCommand', async () => {
    const dto = { duration: 'once' as const, percent_off: 25 };
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    await controller.create(dto);
    expect(commandBus.execute).toHaveBeenCalledWith(new CreateCouponCommand(dto));
  });

  it('findAll dispatches ListCouponsQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ data: [] });
    await controller.findAll({});
    expect(queryBus.execute).toHaveBeenCalledWith(new ListCouponsQuery({}));
  });

  it('findOne dispatches GetCouponQuery', async () => {
    (queryBus.execute as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    await controller.findOne('coupon_123');
    expect(queryBus.execute).toHaveBeenCalledWith(new GetCouponQuery('coupon_123'));
  });

  it('update dispatches UpdateCouponCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'coupon_123' });
    await controller.update('coupon_123', { name: 'Updated' });
    expect(commandBus.execute).toHaveBeenCalledWith(new UpdateCouponCommand('coupon_123', { name: 'Updated' }));
  });

  it('remove dispatches DeleteCouponCommand', async () => {
    (commandBus.execute as jest.Mock).mockResolvedValue({ id: 'coupon_123', deleted: true });
    await controller.remove('coupon_123');
    expect(commandBus.execute).toHaveBeenCalledWith(new DeleteCouponCommand('coupon_123'));
  });
});
