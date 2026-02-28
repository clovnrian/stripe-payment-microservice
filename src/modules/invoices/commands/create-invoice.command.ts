import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateInvoiceDto } from '../../../common/dto/invoice.dto';
import { InvoicesService } from '../invoices.service';

export class CreateInvoiceCommand {
  constructor(public readonly dto: CreateInvoiceDto) {}
}

@CommandHandler(CreateInvoiceCommand)
export class CreateInvoiceHandler implements ICommandHandler<CreateInvoiceCommand> {
  constructor(private readonly invoicesService: InvoicesService) {}

  async execute(command: CreateInvoiceCommand) {
    return this.invoicesService.create(command.dto);
  }
}
