import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { MarketConfig, CreateMarketDto, FeatureFlags, RegulationConfig } from '../../common/interfaces/market.interface';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '@prisma/client';

@Injectable()
export class MarketService {
  private currentMarketId: string;

  // Market templates for quick setup
  private readonly templates = {
    'middle-east': {
      currency: 'AED',
      languages: ['en', 'ar'],
      categories: ['property', 'vehicles', 'electronics', 'services'],
      features: {
        auctions: false,
        escrow: true,
        shipping: true,
        reviews: true,
        messaging: true,
        analytics: true,
        socialLogin: true,
        multiLanguage: true,
      },
      integrations: {
        payments: ['stripe', 'paypal'],
        shipping: ['aramex', 'dhl'],
        sms: ['twilio'],
      },
    },
    'middle-east-2': {
      currency: 'AED',
      languages: ['en', 'ar'],
      categories: ['property', 'vehicles', 'electronics', 'services'],
      features: {
        auctions: false,
        escrow: true,
        shipping: true,
        reviews: true,
        messaging: true,
        analytics: true,
        socialLogin: true,
        multiLanguage: true,
      },
      integrations: {
        payments: ['stripe', 'paypal'],
        shipping: ['aramex', 'dhl', 'fedex'],
        sms: ['twilio'],
      },
    },
  };

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {}

  /**
   * Get current market from context
   */
  async getCurrentMarket(): Promise<MarketConfig> {
    if (!this.currentMarketId) {
      throw new BadRequestException('Market not set in context');
    }

    const market = await this.prisma.market.findUnique({
      where: { id: this.currentMarketId },
      include: { categories: true },
    });

    if (!market) {
      throw new NotFoundException('Market not found');
    }

    return this.formatMarketConfig(market);
  }

  /**
   * Set current market (called by middleware)
   */
  setCurrentMarket(marketId: string): void {
    this.currentMarketId = marketId;
  }

  /**
   * Get market by code (e.g., 'oman', 'uae')
   */
  async getMarketByCode(code: string): Promise<MarketConfig> {
    const market = await this.prisma.market.findUnique({
      where: { code },
      include: { categories: true },
    });

    if (!market) {
      throw new NotFoundException(`Market with code ${code} not found`);
    }

    return this.formatMarketConfig(market);
  }

  /**
   * Get market by domain
   */
  async getMarketByDomain(domain: string): Promise<MarketConfig> {
    const market = await this.prisma.market.findUnique({
      where: { domain },
      include: { categories: true },
    });

    if (!market) {
      throw new NotFoundException(`Market with domain ${domain} not found`);
    }

    return this.formatMarketConfig(market);
  }

  /**
   * Get market by country code
   */
  async getMarketByCountryCode(countryCode: string): Promise<MarketConfig> {
    const market = await this.prisma.market.findUnique({
      where: { countryCode },
      include: { categories: true },
    });

    if (!market) {
      throw new NotFoundException(`Market for country ${countryCode} not found`);
    }

    return this.formatMarketConfig(market);
  }

  /**
   * Create new market
   */
  async createMarket(dto: CreateMarketDto): Promise<MarketConfig> {
    const existing = await this.prisma.market.findFirst({
      where: {
        OR: [{ code: dto.code }, { countryCode: dto.countryCode }],
      },
    });

    if (existing) {
      throw new BadRequestException('Market with this code or country already exists');
    }

    const features = (dto.features || {}) as Prisma.InputJsonValue;
    const regulations = (dto.regulations || {}) as Prisma.InputJsonValue;

    if (dto.template && this.templates[dto.template]) {
      const template = this.templates[dto.template];
      Object.assign(features, template.features);
    }

    const market = await this.prisma.market.create({
      data: {
        code: dto.code,
        name: dto.name,
        countryCode: dto.countryCode,
        currency: dto.currency,
        domain: dto.domain,
        features,
        regulations,
        isActive: true,
      },
      include: { categories: true },
    });

    if (dto.template) {
      await this.setupCategoriesFromTemplate(market.id, dto.template);
    }

    return this.formatMarketConfig(market);
  }

  /**
   * Update market configuration
   */
  async updateMarket(marketId: string, updates: Partial<CreateMarketDto>): Promise<MarketConfig> {
    const market = await this.prisma.market.update({
      where: { id: marketId },
      data: {
        ...(updates.name && { name: updates.name }),
        ...(updates.currency && { currency: updates.currency }),
        ...(updates.domain && { domain: updates.domain }),
        ...(updates.features && { features: updates.features }),
        ...(updates.regulations && { regulations: updates.regulations }),
      },
      include: { categories: true },
    });

    return this.formatMarketConfig(market);
  }

  /**
   * List all markets
   */
  async listMarkets(): Promise<MarketConfig[]> {
    const markets = await this.prisma.market.findMany({
      where: { isActive: true },
      include: { categories: true },
    });

    return markets.map(m => this.formatMarketConfig(m));
  }

  /**
   * Check if feature is enabled for current market
   */
  async isFeatureEnabled(feature: keyof FeatureFlags): Promise<boolean> {
    const market = await this.getCurrentMarket();
    return market.features[feature] || false;
  }

  /**
   * Get market regulations
   */
  async getRegulations(): Promise<RegulationConfig> {
    const market = await this.getCurrentMarket();
    return market.regulations;
  }

  /**
   * Setup categories from template
   */
  private async setupCategoriesFromTemplate(marketId: string, templateName: string): Promise<void> {
    const template = this.templates[templateName];
    if (!template) return;

    // Create default categories for template
    const categoryDefinitions = {
      property: {
        name: 'Property',
        slug: 'property',
        fields: [
          { name: 'bedrooms', label: 'Bedrooms', type: 'number', required: false },
          { name: 'bathrooms', label: 'Bathrooms', type: 'number', required: false },
          { name: 'area', label: 'Area (sqm)', type: 'number', required: false },
          { name: 'furnished', label: 'Furnished', type: 'boolean', required: false },
        ],
      },
      vehicles: {
        name: 'Vehicles',
        slug: 'vehicles',
        fields: [
          { name: 'make', label: 'Make', type: 'text', required: true },
          { name: 'model', label: 'Model', type: 'text', required: true },
          { name: 'year', label: 'Year', type: 'number', required: true },
          { name: 'km', label: 'Kilometers', type: 'number', required: false },
          { name: 'transmission', label: 'Transmission', type: 'select', required: true, options: ['automatic', 'manual'] },
        ],
      },
      electronics: {
        name: 'Electronics',
        slug: 'electronics',
        fields: [
          { name: 'brand', label: 'Brand', type: 'text', required: true },
          { name: 'condition', label: 'Condition', type: 'select', required: true, options: ['new', 'like_new', 'used', 'refurbished'] },
          { name: 'warranty', label: 'Warranty', type: 'boolean', required: false },
        ],
      },
      services: {
        name: 'Services',
        slug: 'services',
        fields: [
          { name: 'serviceType', label: 'Service Type', type: 'text', required: true },
          { name: 'experience', label: 'Years of Experience', type: 'number', required: false },
        ],
      },
    };

    for (const categorySlug of template.categories) {
      const categoryDef = categoryDefinitions[categorySlug];
      if (categoryDef) {
        await this.prisma.category.create({
          data: {
            marketId,
            name: categoryDef.name,
            slug: categoryDef.slug,
            fields: categoryDef.fields,
            isActive: true,
          },
        });
      }
    }
  }

  /**
   * Format market data
   */
  private formatMarketConfig(market: any): MarketConfig {
    return {
      id: market.id,
      code: market.code,
      name: market.name,
      countryCode: market.countryCode,
      currency: market.currency,
      timezone: market.timezone,
      domain: market.domain,
      languages: this.getLanguagesForCountry(market.countryCode),
      features: market.features as FeatureFlags,
      regulations: market.regulations as RegulationConfig,
      integrations: {
        paymentGateways: this.getPaymentGatewaysForCountry(market.countryCode),
        shippingProviders: this.getShippingProvidersForCountry(market.countryCode),
        smsProviders: this.getSmsProvidersForCountry(market.countryCode),
      },
      isActive: market.isActive,
    };
  }

  /**
   * Get languages for country
   */
  private getLanguagesForCountry(countryCode: string): string[] {
    const languageMap = {
      OM: ['en', 'ar'],
      AE: ['en', 'ar'],
      SA: ['en', 'ar'],
    };
    return languageMap[countryCode] || ['en'];
  }

  /**
   * Get payment gateways for country
   */
  private getPaymentGatewaysForCountry(countryCode: string): string[] {
    const gatewayMap = {
      OM: ['paypal', 'stripe'],
      AE: ['stripe', 'paypal'],
      SA: ['stripe', 'paypal'],
    };
    return gatewayMap[countryCode] || ['stripe', 'paypal'];
  }

  /**
   * Get shipping providers for country
   */
  private getShippingProvidersForCountry(countryCode: string): string[] {
    const shippingMap = {
      OM: ['aramex', 'dhl'],
      AE: ['aramex', 'dhl', 'fedex'],
      SA: ['aramex', 'dhl', 'smsa'],
    };
    return shippingMap[countryCode] || ['dhl'];
  }

  /**
   * Get SMS providers for country
   */
  private getSmsProvidersForCountry(countryCode: string): string[] {
    const smsMap = {
      OM: ['twilio'],
      AE: ['twilio'],
      SA: ['twilio'],
    };
    return smsMap[countryCode] || ['twilio'];
  }
}
