import { IsString, IsArray, IsOptional, ValidateNested, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class FeatureFlagsDto {
  @IsBoolean()
  @IsOptional()
  auctions?: boolean;

  @IsBoolean()
  @IsOptional()
  escrow?: boolean;

  @IsBoolean()
  @IsOptional()
  shipping?: boolean;

  @IsBoolean()
  @IsOptional()
  reviews?: boolean;

  @IsBoolean()
  @IsOptional()
  messaging?: boolean;

  @IsBoolean()
  @IsOptional()
  analytics?: boolean;

  @IsBoolean()
  @IsOptional()
  socialLogin?: boolean;

  @IsBoolean()
  @IsOptional()
  multiLanguage?: boolean;
}

export class RegulationConfigDto {
  @IsBoolean()
  @IsOptional()
  requireIdVerification?: boolean;

  @IsBoolean()
  @IsOptional()
  allowAnonymousPosting?: boolean;

  @IsBoolean()
  @IsOptional()
  taxRequired?: boolean;

  @IsBoolean()
  @IsOptional()
  escrowRequired?: boolean;
}

export class CreateAdminMarketDto {
  @IsString()
  name: string;

  @IsString()
  country: string;

  @IsString()
  countryCode: string;

  @IsString()
  currency: string;

  @IsString()
  @IsOptional()
  domain?: string;

  @IsString()
  @IsOptional()
  template?: string; // Reference to market template

  @ValidateNested()
  @Type(() => FeatureFlagsDto)
  @IsOptional()
  features?: FeatureFlagsDto;

  @ValidateNested()
  @Type(() => RegulationConfigDto)
  @IsOptional()
  regulations?: RegulationConfigDto;
}

export class UpdateAdminMarketDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  currency?: string;

  @IsString()
  @IsOptional()
  domain?: string;

  @ValidateNested()
  @Type(() => FeatureFlagsDto)
  @IsOptional()
  features?: FeatureFlagsDto;

  @ValidateNested()
  @Type(() => RegulationConfigDto)
  @IsOptional()
  regulations?: RegulationConfigDto;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
