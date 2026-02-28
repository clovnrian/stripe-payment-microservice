import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { InvoicesService } from '../invoices.service';

export class FinalizeInvoiceCommand {
  constructor(public readonly id: string) {}
}

@CommandHandler(FinalizeInvoiceCommand)
export class FinalizeInvoiceHandler implements ICommandHandler<FinalizeInvoiceCommand> {
  constructor(private readonly invoicesService: InvoicesService) {}

  async execute(command: FinalizeInvoiceCommand) {
    return this.invoicesService.finalize(command.id);
  }
}
