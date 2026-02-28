import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateCouponDto {
  @IsOptional()
  @IsNumber()
  percent_off?: number;

  @IsOptional()
  @IsNumber()
  amount_off?: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsOptional()
  @IsEnum(['once', 'repeating', 'forever'])
  duration!: 'once' | 'repeating' | 'forever';

  @IsOptional()
  @IsNumber()
  duration_in_months?: number;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class UpdateCouponDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class ListCouponsDto {
  @IsOptional()
  limit?: number;

  @IsOptional()
  @IsString()
  starting_after?: string;
}
