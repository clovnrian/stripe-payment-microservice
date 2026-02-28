import { IsOptional, IsString } from 'class-validator';

export class CreateInvoiceDto {
  @IsString()
  customer!: string;

  @IsOptional()
  @IsString()
  subscription?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class UpdateInvoiceDto {
  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class ListInvoicesDto {
  @IsOptional()
  @IsString()
  customer?: string;

  @IsOptional()
  @IsString()
  subscription?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  limit?: number;

  @IsOptional()
  @IsString()
  starting_after?: string;
}
