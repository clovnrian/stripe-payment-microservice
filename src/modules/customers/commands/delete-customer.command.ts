import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CustomersService } from '../customers.service';

export class DeleteCustomerCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(DeleteCustomerCommand)
export class DeleteCustomerHandler implements ICommandHandler<DeleteCustomerCommand> {
  constructor(private readonly customersService: CustomersService) {}

  async execute(command: DeleteCustomerCommand) {
    return this.customersService.remove(command.id);
  }
}
