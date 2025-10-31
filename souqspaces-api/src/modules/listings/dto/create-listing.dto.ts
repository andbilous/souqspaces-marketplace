import { IsString, IsNumber, IsOptional, IsEnum, IsJSON, IsArray } from 'class-validator';
import { ListingStatus } from '@prisma/client';

export class CreateListingDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsString()
  currency: string;

  @IsString()
  categoryId: string;

  @IsOptional()
  @IsJSON()
  location?: string;

  @IsOptional()
  @IsEnum(ListingStatus)
  status?: ListingStatus;

  @IsOptional()
  @IsJSON()
  customFields?: string;
}
