import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateCustomerDto } from '../../../common/dto/customer.dto';
import { CustomersService } from '../customers.service';

export class CreateCustomerCommand {
  constructor(public readonly dto: CreateCustomerDto) {}
}

@CommandHandler(CreateCustomerCommand)
export class CreateCustomerHandler implements ICommandHandler<CreateCustomerCommand> {
  constructor(private readonly customersService: CustomersService) {}

  async execute(command: CreateCustomerCommand) {
    return this.customersService.create(command.dto);
  }
}
