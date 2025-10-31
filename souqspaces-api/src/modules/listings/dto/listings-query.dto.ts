import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ListingStatus } from '@prisma/client';

enum ListingCategory {
  PROPERTY = 'property',
  VEHICLES = 'vehicles',
  ELECTRONICS = 'electronics',
  SERVICES = 'services',
  JOBS = 'jobs',
}

export class ListingsQueryDto {
  @IsOptional()
  @IsEnum(ListingCategory)
  category?: ListingCategory;

  @IsOptional()
  @IsEnum(ListingStatus)
  status?: ListingStatus;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  search?: string;
}
