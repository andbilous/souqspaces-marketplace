import { IsString, IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CategoryFieldDto } from './create-category.dto';

export class UpdateCategoryDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CategoryFieldDto)
  @IsOptional()
  fields?: CategoryFieldDto[];

  @IsString()
  @IsOptional()
  icon?: string;
}
