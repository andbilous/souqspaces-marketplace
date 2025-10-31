import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import type { AnalyticsEvent, DateRange } from './analytics.service';
import { AnalyticsService } from './analytics.service';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('analytics')
@Controller('analytics')
@UseGuards(JwtAccessGuard, RolesGuard)
@Roles('ADMIN', 'MARKET_ADMIN')
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  // ============ EVENT TRACKING ============

  @Post('events')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Track analytics event' })
  @ApiOkResponse({ description: 'Event tracked successfully' })
  async trackEvent(@Body() event: AnalyticsEvent) {
    await this.analyticsService.trackEvent(event);
    return { success: true };
  }

  @Post('events/batch')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Batch track events' })
  @ApiOkResponse({ description: 'Events tracked successfully' })
  async batchTrackEvents(@Body() events: AnalyticsEvent[]) {
    await this.analyticsService.batchTrackEvents(events);
    return { success: true, count: events.length };
  }

  // ============ MARKET ANALYTICS ============

  @Get('markets/:marketId/stats')
  @ApiOperation({ summary: 'Get market statistics' })
  @ApiOkResponse({ description: 'Market statistics' })
  async getMarketStats(
    @Param('marketId') marketId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.getMarketStats(marketId, period);
  }

  @Get('markets/:marketId/trends')
  @ApiOperation({ summary: 'Get category trends' })
  @ApiOkResponse({ description: 'Category trends' })
  async getCategoryTrends(
    @Param('marketId') marketId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.getCategoryTrends(marketId, period);
  }

  @Get('markets/:marketId/top-listings')
  @ApiOperation({ summary: 'Get top listings' })
  @ApiOkResponse({ description: 'Top listings' })
  async getTopListings(
    @Param('marketId') marketId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Query('limit') limit: number = 10,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.getTopListings(marketId, period, limit);
  }

  @Get('markets/:marketId/top-sellers')
  @ApiOperation({ summary: 'Get top sellers' })
  @ApiOkResponse({ description: 'Top sellers' })
  async getTopSellers(
    @Param('marketId') marketId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Query('limit') limit: number = 10,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.getTopSellers(marketId, period, limit);
  }

  @Get('markets/:marketId/dashboard')
  @ApiOperation({ summary: 'Get real-time dashboard' })
  @ApiOkResponse({ description: 'Dashboard data' })
  async getRealTimeDashboard(@Param('marketId') marketId: string) {
    return await this.analyticsService.getRealTimeDashboard(marketId);
  }

  @Get('markets/:marketId/report/:reportType')
  @ApiOperation({ summary: 'Generate market report' })
  @ApiOkResponse({ description: 'Market report' })
  async generateMarketReport(
    @Param('marketId') marketId: string,
    @Param('reportType') reportType: 'daily' | 'weekly' | 'monthly',
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.generateMarketReport(marketId, period, reportType);
  }

  // ============ LISTING ANALYTICS ============

  @Get('listings/:listingId/performance')
  @ApiOperation({ summary: 'Get listing performance' })
  @ApiOkResponse({ description: 'Listing performance' })
  async getListingPerformance(@Param('listingId') listingId: string) {
    return await this.analyticsService.getListingPerformance(listingId);
  }

  // ============ SELLER ANALYTICS ============

  @Get('sellers/:sellerId/performance')
  @ApiOperation({ summary: 'Get seller performance' })
  @ApiOkResponse({ description: 'Seller performance' })
  async getSellerPerformance(@Param('sellerId') sellerId: string) {
    return await this.analyticsService.getSellerPerformance(sellerId);
  }

  // ============ USER ANALYTICS ============

  @Get('users/:userId/behavior')
  @ApiOperation({ summary: 'Get user behavior' })
  @ApiOkResponse({ description: 'User behavior' })
  async getUserBehavior(
    @Param('userId') userId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const period: DateRange = { start: startDate, end: endDate };
    return await this.analyticsService.getUserBehavior(userId, period);
  }
}
