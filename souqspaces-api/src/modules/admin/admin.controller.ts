import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateAdminMarketDto, UpdateAdminMarketDto } from './dto/admin-market.dto';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { PaginationDto, PaginatedResponse } from '../../common/dto/pagination.dto';

@Controller('admin')
@UseGuards(JwtAccessGuard, RolesGuard)
@Roles('ADMIN', 'MARKET_ADMIN')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // ============ MARKET MANAGEMENT ============

  @Get('markets')
  async getAllMarkets(@Query() pagination: PaginationDto) {
    const markets = await this.adminService.getAllMarkets();
    const skip = pagination.skip;
    const take = pagination.limit || 20;
    const total = markets.length;
    
    return {
      data: markets.slice(skip, skip + take),
      total,
      page: pagination.page || 1,
      limit: take,
      totalPages: Math.ceil(total / take),
    };
  }

  @Get('markets/:id')
  async getMarketById(@Param('id') id: string) {
    return await this.adminService.getMarketById(id);
  }

  @Post('markets')
  @Roles('ADMIN')
  async createMarket(@Body() dto: CreateAdminMarketDto) {
    return await this.adminService.createMarket(dto);
  }

  @Put('markets/:id')
  @Roles('ADMIN')
  async updateMarket(@Param('id') id: string, @Body() dto: UpdateAdminMarketDto) {
    return await this.adminService.updateMarket(id, dto);
  }

  @Delete('markets/:id')
  @Roles('ADMIN')
  async deleteMarket(@Param('id') id: string) {
    await this.adminService.deleteMarket(id);
    return { success: true };
  }

  @Post('markets/:id/activate')
  @Roles('ADMIN')
  async activateMarket(@Param('id') id: string) {
    return await this.adminService.updateMarket(id, { isActive: true });
  }

  @Post('markets/:id/deactivate')
  @Roles('ADMIN')
  async deactivateMarket(@Param('id') id: string) {
    return await this.adminService.updateMarket(id, { isActive: false });
  }

  // ============ MARKET TEMPLATES ============

  @Get('templates')
  async getTemplates() {
    return await this.adminService.getAvailableTemplates();
  }

  @Get('templates/:name')
  async getTemplate(@Param('name') name: string) {
    return await this.adminService.getTemplate(name);
  }

  // ============ MARKET STATISTICS ============

  @Get('markets/:id/stats')
  async getMarketStats(@Param('id') id: string) {
    return await this.adminService.getMarketStats(id);
  }

  @Get('markets/:id/listings-count')
  async getListingsCount(@Param('id') id: string) {
    return await this.adminService.getListingsCount(id);
  }

  @Get('markets/:id/users-count')
  async getUsersCount(@Param('id') id: string) {
    return await this.adminService.getUsersCount(id);
  }

  @Get('markets/:id/revenue')
  async getMarketRevenue(@Param('id') id: string) {
    return await this.adminService.getMarketRevenue(id);
  }

  // ============ FEATURE FLAGS ============

  @Get('markets/:id/features')
  async getMarketFeatures(@Param('id') id: string) {
    return await this.adminService.getMarketFeatures(id);
  }

  @Put('markets/:id/features')
  @Roles('ADMIN')
  async updateMarketFeatures(@Param('id') id: string, @Body() features: any) {
    return await this.adminService.updateMarketFeatures(id, features);
  }

  @Post('markets/:id/features/:feature/enable')
  @Roles('ADMIN')
  async enableFeature(@Param('id') id: string, @Param('feature') feature: string) {
    return await this.adminService.enableFeature(id, feature);
  }

  @Post('markets/:id/features/:feature/disable')
  @Roles('ADMIN')
  async disableFeature(@Param('id') id: string, @Param('feature') feature: string) {
    return await this.adminService.disableFeature(id, feature);
  }

  // ============ REGULATIONS ============

  @Get('markets/:id/regulations')
  async getMarketRegulations(@Param('id') id: string) {
    return await this.adminService.getMarketRegulations(id);
  }

  @Put('markets/:id/regulations')
  @Roles('ADMIN')
  async updateMarketRegulations(@Param('id') id: string, @Body() regulations: any) {
    return await this.adminService.updateMarketRegulations(id, regulations);
  }

  // ============ DASHBOARD ============

  @Get('dashboard')
  async getDashboard() {
    return await this.adminService.getDashboard();
  }

  @Get('dashboard/overview')
  async getDashboardOverview() {
    return await this.adminService.getDashboardOverview();
  }

  @Get('dashboard/markets-summary')
  async getMarketsSummary() {
    return await this.adminService.getMarketsSummary();
  }
}
