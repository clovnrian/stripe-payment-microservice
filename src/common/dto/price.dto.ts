import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePriceDto {
  @IsString()
  product!: string;

  @IsNumber()
  unit_amount!: number;

  @IsString()
  currency!: string;

  @IsOptional()
  @IsEnum(['one_time', 'recurring'])
  type?: 'one_time' | 'recurring';

  @IsOptional()
  recurring?: {
    interval: 'day' | 'week' | 'month' | 'year';
    interval_count?: number;
  };

  @IsOptional()
  metadata?: Record<string, string>;
}

export class UpdatePriceDto {
  @IsOptional()
  @IsString()
  nickname?: string;

  @IsOptional()
  active?: boolean;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class ListPricesDto {
  @IsOptional()
  @IsString()
  product?: string;

  @IsOptional()
  active?: boolean;

  @IsOptional()
  limit?: number;

  @IsOptional()
  @IsString()
  starting_after?: string;
}
