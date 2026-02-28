import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class SubscriptionItemDto {
  @IsString()
  price!: string;

  @IsOptional()
  quantity?: number;
}

export class CreateSubscriptionDto {
  @IsString()
  customer!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubscriptionItemDto)
  items!: SubscriptionItemDto[];

  @IsOptional()
  metadata?: Record<string, string>;
}

export class UpdateSubscriptionDto {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubscriptionItemDto)
  items?: SubscriptionItemDto[];

  @IsOptional()
  @IsString()
  cancel_at_period_end?: boolean;

  @IsOptional()
  metadata?: Record<string, string>;
}

export class ListSubscriptionsDto {
  @IsOptional()
  @IsString()
  customer?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  limit?: number;

  @IsOptional()
  @IsString()
  starting_after?: string;
}
