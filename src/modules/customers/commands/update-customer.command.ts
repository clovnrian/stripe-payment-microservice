import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateCustomerDto } from '../../../common/dto/customer.dto';
import { CustomersService } from '../customers.service';

export class UpdateCustomerCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateCustomerDto,
  ) {}
}

@CommandHandler(UpdateCustomerCommand)
export class UpdateCustomerHandler implements ICommandHandler<UpdateCustomerCommand> {
  constructor(private readonly customersService: CustomersService) {}

  async execute(command: UpdateCustomerCommand) {
    return this.customersService.update(command.id, command.dto);
  }
}
