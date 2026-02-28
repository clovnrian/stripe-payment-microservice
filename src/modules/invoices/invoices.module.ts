import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { InvoicesController } from './invoices.controller';
import { InvoicesService } from './invoices.service';
import { CreateInvoiceHandler } from './commands/create-invoice.command';
import { UpdateInvoiceHandler } from './commands/update-invoice.command';
import { FinalizeInvoiceHandler } from './commands/finalize-invoice.command';
import { GetInvoiceHandler } from './queries/get-invoice.query';
import { ListInvoicesHandler } from './queries/list-invoices.query';

const CommandHandlers = [CreateInvoiceHandler, UpdateInvoiceHandler, FinalizeInvoiceHandler];
const QueryHandlers = [GetInvoiceHandler, ListInvoicesHandler];

@Module({
  imports: [CqrsModule],
  controllers: [InvoicesController],
  providers: [InvoicesService, ...CommandHandlers, ...QueryHandlers],
  exports: [InvoicesService],
})
export class InvoicesModule {}
