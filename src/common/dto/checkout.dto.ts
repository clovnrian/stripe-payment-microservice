import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CheckoutLineItemDto {
  @IsString()
  price!: string;

  @IsOptional()
  quantity?: number;
}

export class CreateCheckoutSessionDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CheckoutLineItemDto)
  line_items!: CheckoutLineItemDto[];

  @IsString()
  mode!: 'payment' | 'subscription' | 'setup';

  @IsString()
  success_url!: string;

  @IsString()
  cancel_url!: string;

  @IsOptional()
  @IsString()
  customer?: string;

  @IsOptional()
  metadata?: Record<string, string>;
}
