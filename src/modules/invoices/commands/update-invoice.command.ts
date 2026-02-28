import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateInvoiceDto } from '../../../common/dto/invoice.dto';
import { InvoicesService } from '../invoices.service';

export class UpdateInvoiceCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateInvoiceDto,
  ) {}
}

@CommandHandler(UpdateInvoiceCommand)
export class UpdateInvoiceHandler implements ICommandHandler<UpdateInvoiceCommand> {
  constructor(private readonly invoicesService: InvoicesService) {}

  async execute(command: UpdateInvoiceCommand) {
    return this.invoicesService.update(command.id, command.dto);
  }
}
