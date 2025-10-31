/**
 * Multi-tenant Market Configuration Interfaces
 */

export interface FeatureFlags {
  auctions: boolean;
  escrow: boolean;
  shipping: boolean;
  reviews: boolean;
  messaging: boolean;
  analytics: boolean;
  socialLogin: boolean;
  multiLanguage: boolean;
}

export interface RegulationConfig {
  requireIdVerification: boolean;
  allowAnonymousPosting: boolean;
  taxRequired: boolean;
  escrowRequired: boolean;
}

export interface MarketConfig {
  id: string;
  code: string; // 'oman', 'uae', 'saudi'
  name: string;
  countryCode: string; // 'OM', 'AE', 'SA'
  currency: string; // 'OMR', 'AED', 'SAR'
  timezone: string;
  domain?: string; // souqspaces.om, souqspaces.ae
  languages: string[]; // ['en', 'ar']
  
  features: FeatureFlags;
  regulations: RegulationConfig;
  
  integrations: {
    paymentGateways: string[]; // ['stripe', 'paypal', 'oman_bank']
    shippingProviders: string[]; // ['aramex', 'dhl']
    smsProviders: string[]; // ['twilio', 'oman_sms']
  };
  
  isActive: boolean;
}

export interface CategoryField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'multiselect' | 'boolean' | 'date';
  required: boolean;
  options?: string[]; // For select/multiselect
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface CategoryConfig {
  id: string;
  marketId: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  fields: CategoryField[];
  validation: Record<string, any>;
  isActive: boolean;
}

export interface MarketTemplate {
  name: string;
  currency: string;
  languages: string[];
  categories: string[]; // Category slugs
  features: FeatureFlags;
  integrations: {
    payments: string[];
    shipping: string[];
    sms: string[];
  };
}

export interface CreateMarketDto {
  code: string;
  name: string;
  countryCode: string;
  currency: string;
  domain?: string;
  template?: string; // Reference to template
  features?: Partial<FeatureFlags>;
  regulations?: Partial<RegulationConfig>;
}
