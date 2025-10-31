import { IsString, IsEnum, IsOptional, IsArray, IsBoolean, IsNumber, ValidateNested, IsObject } from 'class-validator';
import { Type } from 'class-transformer';

export enum AttributeTypeEnum {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
  SELECT = 'SELECT',
  MULTISELECT = 'MULTISELECT',
  BOOLEAN = 'BOOLEAN',
  DATE = 'DATE'
}

export class ValidationRulesDto {
  @IsOptional()
  @IsNumber()
  min?: number;

  @IsOptional()
  @IsNumber()
  max?: number;

  @IsOptional()
  @IsString()
  pattern?: string;

  @IsOptional()
  @IsBoolean()
  required?: boolean;

  @IsOptional()
  @IsNumber()
  minLength?: number;

  @IsOptional()
  @IsNumber()
  maxLength?: number;
}

export class AttributeOptionDto {
  @IsString()
  value: string;

  @IsString()
  label: string;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class CreateAttributeDto {
  @IsString()
  name: string;

  @IsString()
  label: string;

  @IsEnum(AttributeTypeEnum)
  type: AttributeTypeEnum;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => ValidationRulesDto)
  validationRules?: ValidationRulesDto;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttributeOptionDto)
  options?: AttributeOptionDto[];
}

export class CreateCategoryAttributeDto {
  @IsString()
  attributeId: string;

  @IsBoolean()
  @IsOptional()
  isRequired?: boolean;

  @IsBoolean()
  @IsOptional()
  isFilterable?: boolean;

  @IsBoolean()
  @IsOptional()
  isSearchable?: boolean;

  @IsOptional()
  @IsNumber()
  sortOrder?: number;
}

export class ProductAttributeValueDto {
  @IsString()
  attributeId: string;

  @IsOptional()
  @IsString()
  stringValue?: string;

  @IsOptional()
  @IsNumber()
  numberValue?: number;

  @IsOptional()
  @IsBoolean()
  booleanValue?: boolean;

  @IsOptional()
  dateValue?: Date;

  @IsOptional()
  @IsString()
  selectedOptionId?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  multiSelectValues?: string[];
}

export class CreateProductWithAttributesDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  categoryId: string;

  @IsNumber()
  price: number;

  @IsString()
  currency: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductAttributeValueDto)
  attributes: ProductAttributeValueDto[];
}

export class UpdateProductAttributesDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductAttributeValueDto)
  attributes: ProductAttributeValueDto[];
}
