import { IsOptional, IsString } from 'class-validator';

export class CreatePaymentMethodDto {
  @IsString()
  type!: string;

  @IsOptional()
  card?: {
    number: string;
    exp_month: number;
    exp_year: number;
    cvc: string;
  };

  @IsOptional()
  metadata?: Record<string, string>;
}

export class AttachPaymentMethodDto {
  @IsString()
  customer!: string;
}

export class UpdatePaymentMethodDto {
  @IsOptional()
  metadata?: Record<string, string>;
}

export class ListPaymentMethodsDto {
  @IsString()
  customer!: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  limit?: number;

  @IsOptional()
  @IsString()
  starting_after?: string;
}
