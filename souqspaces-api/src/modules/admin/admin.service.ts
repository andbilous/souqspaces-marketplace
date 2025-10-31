import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateAdminMarketDto, UpdateAdminMarketDto } from './dto/admin-market.dto';
import { MARKET_TEMPLATES, COUNTRY_CONFIGS } from '../../config/market-templates.config';

@Injectable()
export class AdminService {
  private prisma: any; // Will be injected

  // ============ MARKET MANAGEMENT ============

  async getAllMarkets() {
    return await this.prisma.market.findMany({
      include: {
        categories: true,
        _count: {
          select: { listings: true, users: true },
        },
      },
    });
  }

  async getMarketById(id: string) {
    const market = await this.prisma.market.findUnique({
      where: { id },
      include: {
        categories: true,
        _count: {
          select: { listings: true, users: true },
        },
      },
    });

    if (!market) {
      throw new NotFoundException(`Market ${id} not found`);
    }

    return market;
  }

  async createMarket(dto: CreateAdminMarketDto) {
    // Validate country code
    if (!COUNTRY_CONFIGS[dto.countryCode]) {
      throw new BadRequestException(`Invalid country code: ${dto.countryCode}`);
    }

    // Check if market already exists
    const existing = await this.prisma.market.findFirst({
      where: {
        OR: [{ code: dto.country }, { countryCode: dto.countryCode }],
      },
    });

    if (existing) {
      throw new BadRequestException('Market already exists for this country');
    }

    // Get template if specified
    let features = dto.features || {};
    let regulations = dto.regulations || {};

    if (dto.template && MARKET_TEMPLATES[dto.template]) {
      const template = MARKET_TEMPLATES[dto.template];
      features = { ...template.features, ...features };
      regulations = { ...template.regulations, ...regulations };
    }

    const market = await this.prisma.market.create({
      data: {
        code: dto.country,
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

    // Setup categories from template if provided
    if (dto.template) {
      await this.setupCategoriesFromTemplate(market.id, dto.template);
    }

    return market;
  }

  async updateMarket(id: string, dto: UpdateAdminMarketDto) {
    const market = await this.prisma.market.update({
      where: { id },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.currency && { currency: dto.currency }),
        ...(dto.domain && { domain: dto.domain }),
        ...(dto.features && { features: dto.features }),
        ...(dto.regulations && { regulations: dto.regulations }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
      include: { categories: true },
    });

    return market;
  }

  async deleteMarket(id: string) {
    // Check if market has listings
    const listingsCount = await this.prisma.listing.count({
      where: { marketId: id },
    });

    if (listingsCount > 0) {
      throw new BadRequestException(`Cannot delete market with ${listingsCount} listings`);
    }

    await this.prisma.market.delete({
      where: { id },
    });
  }

  // ============ TEMPLATES ============

  async getAvailableTemplates() {
    return Object.entries(MARKET_TEMPLATES).map(([key, template]) => ({
      templateName: key,
      ...template,
    }));
  }

  async getTemplate(name: string) {
    const template = MARKET_TEMPLATES[name];

    if (!template) {
      throw new NotFoundException(`Template ${name} not found`);
    }

    return { name, ...template };
  }

  // ============ STATISTICS ============

  async getMarketStats(marketId: string) {
    const market = await this.getMarketById(marketId);

    const [listingsCount, usersCount, activeListings, totalRevenue] = await Promise.all([
      this.prisma.listing.count({ where: { marketId } }),
      this.prisma.user.count({ where: { marketId } }),
      this.prisma.listing.count({ where: { marketId, status: 'ACTIVE' } }),
      this.getMarketRevenue(marketId),
    ]);

    return {
      marketId,
      marketName: market.name,
      listingsCount,
      usersCount,
      activeListings,
      totalRevenue,
      features: market.features,
      regulations: market.regulations,
    };
  }

  async getListingsCount(marketId: string) {
    const total = await this.prisma.listing.count({ where: { marketId } });
    const active = await this.prisma.listing.count({
      where: { marketId, status: 'ACTIVE' },
    });
    const draft = await this.prisma.listing.count({
      where: { marketId, status: 'DRAFT' },
    });
    const sold = await this.prisma.listing.count({
      where: { marketId, status: 'SOLD' },
    });

    return { total, active, draft, sold };
  }

  async getUsersCount(marketId: string) {
    const total = await this.prisma.user.count({ where: { marketId } });
    const admins = await this.prisma.user.count({
      where: { marketId, role: 'ADMIN' },
    });
    const users = await this.prisma.user.count({
      where: { marketId, role: 'USER' },
    });

    return { total, admins, users };
  }

  async getMarketRevenue(marketId: string) {
    // Placeholder - implement based on your payment model
    return 0;
  }

  // ============ FEATURE FLAGS ============

  async getMarketFeatures(marketId: string) {
    const market = await this.getMarketById(marketId);
    return market.features;
  }

  async updateMarketFeatures(marketId: string, features: any) {
    return await this.updateMarket(marketId, { features });
  }

  async enableFeature(marketId: string, feature: string) {
    const market = await this.getMarketById(marketId);
    const features = { ...market.features, [feature]: true };
    return await this.updateMarket(marketId, { features });
  }

  async disableFeature(marketId: string, feature: string) {
    const market = await this.getMarketById(marketId);
    const features = { ...market.features, [feature]: false };
    return await this.updateMarket(marketId, { features });
  }

  // ============ REGULATIONS ============

  async getMarketRegulations(marketId: string) {
    const market = await this.getMarketById(marketId);
    return market.regulations;
  }

  async updateMarketRegulations(marketId: string, regulations: any) {
    return await this.updateMarket(marketId, { regulations });
  }

  // ============ DASHBOARD ============

  async getDashboard() {
    const markets = await this.getAllMarkets();
    const overview = await this.getDashboardOverview();

    return {
      overview,
      markets: markets.map(m => ({
        id: m.id,
        name: m.name,
        code: m.code,
        countryCode: m.countryCode,
        currency: m.currency,
        isActive: m.isActive,
        listingsCount: m._count.listings,
        usersCount: m._count.users,
      })),
    };
  }

  async getDashboardOverview() {
    const markets = await this.prisma.market.findMany();
    const totalListings = await this.prisma.listing.count();
    const totalUsers = await this.prisma.user.count();
    const activeMarkets = markets.filter(m => m.isActive).length;

    return {
      totalMarkets: markets.length,
      activeMarkets,
      totalListings,
      totalUsers,
      avgListingsPerMarket: Math.round(totalListings / markets.length),
      avgUsersPerMarket: Math.round(totalUsers / markets.length),
    };
  }

  async getMarketsSummary() {
    const markets = await this.getAllMarkets();

    return markets.map(market => ({
      id: market.id,
      name: market.name,
      code: market.code,
      countryCode: market.countryCode,
      currency: market.currency,
      domain: market.domain,
      isActive: market.isActive,
      listingsCount: market._count.listings,
      usersCount: market._count.users,
      categoriesCount: market.categories.length,
      features: market.features,
      regulations: market.regulations,
      createdAt: market.createdAt,
      updatedAt: market.updatedAt,
    }));
  }

  // ============ HELPER METHODS ============

  private async setupCategoriesFromTemplate(marketId: string, templateName: string) {
    const template = MARKET_TEMPLATES[templateName];
    if (!template) return;

    // Create categories from template
    // Implementation depends on your category definitions
  }
}
