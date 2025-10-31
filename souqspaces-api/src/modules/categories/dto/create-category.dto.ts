import { IsString, IsArray, IsOptional, IsBoolean, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CategoryFieldDto {
  @IsString()
  name: string;

  @IsString()
  label: string;

  @IsString()
  type: 'text' | 'number' | 'select' | 'multiselect' | 'boolean' | 'date';

  @IsBoolean()
  required: boolean;

  @IsArray()
  @IsOptional()
  options?: string[];

  @IsOptional()
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export class CreateCategoryDto {
  @IsString()
  marketId: string;

  @IsString()
  name: string;

  @IsString()
  slug: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  icon?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CategoryFieldDto)
  fields: CategoryFieldDto[];

  @IsString()
  @IsOptional()
  parentId?: string;
}
