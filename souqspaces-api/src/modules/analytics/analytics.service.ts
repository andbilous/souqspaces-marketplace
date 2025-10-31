import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Analytics Service for BigQuery Integration
 * Handles event tracking, data aggregation, and reporting
 */
@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);
  private bigQuery: any; // Will be initialized with BigQuery client

  constructor(private configService: ConfigService) {
    this.initializeBigQuery();
  }

  /**
   * Initialize BigQuery client
   */
  private initializeBigQuery() {
    try {
      // BigQuery client will be initialized here
      // const { BigQuery } = require('@google-cloud/bigquery');
      // this.bigQuery = new BigQuery({
      //   projectId: this.configService.get('BIGQUERY_PROJECT_ID'),
      //   keyFilename: this.configService.get('BIGQUERY_KEY_FILE')
      // });
      this.logger.log('BigQuery client initialized');
    } catch (error) {
      this.logger.error('Failed to initialize BigQuery', error);
    }
  }

  /**
   * Track event for analytics
   */
  async trackEvent(event: AnalyticsEvent): Promise<void> {
    try {
      const enrichedEvent = {
        ...event,
        timestamp: new Date().toISOString(),
        eventId: this.generateEventId(),
      };

      // Send to BigQuery
      await this.insertEventToBigQuery(enrichedEvent);

      // Also cache in Redis for real-time analytics
      await this.cacheEventInRedis(enrichedEvent);

      this.logger.debug(`Event tracked: ${event.type}`);
    } catch (error) {
      this.logger.error(`Failed to track event: ${event.type}`, error);
    }
  }

  /**
   * Batch insert events to BigQuery
   */
  async batchTrackEvents(events: AnalyticsEvent[]): Promise<void> {
    try {
      const enrichedEvents = events.map(event => ({
        ...event,
        timestamp: new Date().toISOString(),
        eventId: this.generateEventId(),
      }));

      await this.insertEventsToBigQuery(enrichedEvents);
      this.logger.debug(`Batch tracked ${events.length} events`);
    } catch (error) {
      this.logger.error(`Failed to batch track events`, error);
    }
  }

  /**
   * Get market statistics
   */
  async getMarketStats(marketId: string, period: DateRange): Promise<MarketStats> {
    try {
      const query = `
        SELECT
          COUNT(*) as totalEvents,
          COUNT(DISTINCT userId) as uniqueUsers,
          COUNT(DISTINCT listingId) as uniqueListings,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as views,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as contacts,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as sales,
          AVG(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as avgPrice,
          MAX(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as maxPrice,
          MIN(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as minPrice
        FROM \`analytics_events\`
        WHERE marketId = @marketId
          AND timestamp >= @startDate
          AND timestamp < @endDate
      `;

      const options = {
        query,
        location: 'US',
        params: {
          marketId,
          startDate: period.start,
          endDate: period.end,
        },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows[0] || {};
    } catch (error) {
      this.logger.error(`Failed to get market stats for ${marketId}`, error);
      throw error;
    }
  }

  /**
   * Get listing performance
   */
  async getListingPerformance(listingId: string): Promise<ListingStats> {
    try {
      const query = `
        SELECT
          listingId,
          COUNT(*) as totalInteractions,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as views,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as contacts,
          COUNT(CASE WHEN type = 'listing.saved' THEN 1 END) as saves,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as sales,
          COUNT(DISTINCT userId) as uniqueUsers,
          TIMESTAMP_DIFF(MAX(timestamp), MIN(timestamp), HOUR) as activeHours
        FROM \`analytics_events\`
        WHERE listingId = @listingId
        GROUP BY listingId
      `;

      const options = {
        query,
        location: 'US',
        params: { listingId },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows[0] || {};
    } catch (error) {
      this.logger.error(`Failed to get listing performance for ${listingId}`, error);
      throw error;
    }
  }

  /**
   * Get category trends
   */
  async getCategoryTrends(marketId: string, period: DateRange): Promise<CategoryTrend[]> {
    try {
      const query = `
        SELECT
          JSON_EXTRACT_SCALAR(metadata, '$.category') as category,
          COUNT(*) as eventCount,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as views,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as sales,
          AVG(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as avgPrice,
          COUNT(DISTINCT userId) as uniqueUsers
        FROM \`analytics_events\`
        WHERE marketId = @marketId
          AND timestamp >= @startDate
          AND timestamp < @endDate
        GROUP BY category
        ORDER BY eventCount DESC
      `;

      const options = {
        query,
        location: 'US',
        params: {
          marketId,
          startDate: period.start,
          endDate: period.end,
        },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows || [];
    } catch (error) {
      this.logger.error(`Failed to get category trends for ${marketId}`, error);
      throw error;
    }
  }

  /**
   * Get seller performance
   */
  async getSellerPerformance(sellerId: string): Promise<SellerStats> {
    try {
      const query = `
        SELECT
          userId as sellerId,
          COUNT(DISTINCT listingId) as totalListings,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as totalViews,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as totalContacts,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as totalSales,
          AVG(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as avgPrice,
          COUNT(DISTINCT DATE(timestamp)) as activeDays
        FROM \`analytics_events\`
        WHERE userId = @sellerId
        GROUP BY userId
      `;

      const options = {
        query,
        location: 'US',
        params: { sellerId },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows[0] || {};
    } catch (error) {
      this.logger.error(`Failed to get seller performance for ${sellerId}`, error);
      throw error;
    }
  }

  /**
   * Get user behavior analysis
   */
  async getUserBehavior(userId: string, period: DateRange): Promise<UserBehavior> {
    try {
      const query = `
        SELECT
          userId,
          COUNT(*) as totalActions,
          COUNT(DISTINCT listingId) as viewedListings,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as contactedListings,
          COUNT(CASE WHEN type = 'listing.saved' THEN 1 END) as savedListings,
          COUNT(CASE WHEN type = 'listing.purchased' THEN 1 END) as purchases,
          ARRAY_AGG(DISTINCT JSON_EXTRACT_SCALAR(metadata, '$.category') IGNORE NULLS) as preferredCategories,
          MIN(timestamp) as firstAction,
          MAX(timestamp) as lastAction
        FROM \`analytics_events\`
        WHERE userId = @userId
          AND timestamp >= @startDate
          AND timestamp < @endDate
        GROUP BY userId
      `;

      const options = {
        query,
        location: 'US',
        params: {
          userId,
          startDate: period.start,
          endDate: period.end,
        },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows[0] || {};
    } catch (error) {
      this.logger.error(`Failed to get user behavior for ${userId}`, error);
      throw error;
    }
  }

  /**
   * Generate market report
   */
  async generateMarketReport(
    marketId: string,
    period: DateRange,
    reportType: 'daily' | 'weekly' | 'monthly',
  ): Promise<MarketReport> {
    try {
      const [stats, trends, topListings, topSellers] = await Promise.all([
        this.getMarketStats(marketId, period),
        this.getCategoryTrends(marketId, period),
        this.getTopListings(marketId, period, 10),
        this.getTopSellers(marketId, period, 10),
      ]);

      return {
        marketId,
        period,
        reportType,
        generatedAt: new Date(),
        stats,
        trends,
        topListings,
        topSellers,
      };
    } catch (error) {
      this.logger.error(`Failed to generate market report for ${marketId}`, error);
      throw error;
    }
  }

  /**
   * Get top listings by views
   */
  async getTopListings(
    marketId: string,
    period: DateRange,
    limit: number = 10,
  ): Promise<ListingRanking[]> {
    try {
      const query = `
        SELECT
          listingId,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as views,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as contacts,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as sales,
          SAFE_DIVIDE(
            COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END),
            COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END)
          ) as conversionRate
        FROM \`analytics_events\`
        WHERE marketId = @marketId
          AND timestamp >= @startDate
          AND timestamp < @endDate
        GROUP BY listingId
        ORDER BY views DESC
        LIMIT @limit
      `;

      const options = {
        query,
        location: 'US',
        params: {
          marketId,
          startDate: period.start,
          endDate: period.end,
          limit,
        },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows || [];
    } catch (error) {
      this.logger.error(`Failed to get top listings for ${marketId}`, error);
      throw error;
    }
  }

  /**
   * Get top sellers by sales
   */
  async getTopSellers(
    marketId: string,
    period: DateRange,
    limit: number = 10,
  ): Promise<SellerRanking[]> {
    try {
      const query = `
        SELECT
          userId as sellerId,
          COUNT(DISTINCT listingId) as activeListings,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as sales,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as totalViews,
          SAFE_DIVIDE(
            COUNT(CASE WHEN type = 'listing.sold' THEN 1 END),
            COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END)
          ) as conversionRate,
          AVG(CAST(JSON_EXTRACT_SCALAR(metadata, '$.price') AS FLOAT64)) as avgPrice
        FROM \`analytics_events\`
        WHERE marketId = @marketId
          AND timestamp >= @startDate
          AND timestamp < @endDate
          AND type IN ('listing.viewed', 'listing.sold')
        GROUP BY userId
        ORDER BY sales DESC
        LIMIT @limit
      `;

      const options = {
        query,
        location: 'US',
        params: {
          marketId,
          startDate: period.start,
          endDate: period.end,
          limit,
        },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows || [];
    } catch (error) {
      this.logger.error(`Failed to get top sellers for ${marketId}`, error);
      throw error;
    }
  }

  /**
   * Get real-time dashboard data
   */
  async getRealTimeDashboard(marketId: string): Promise<RealtimeDashboard> {
    try {
      const query = `
        SELECT
          COUNT(*) as eventsLast24h,
          COUNT(DISTINCT userId) as activeUsersLast24h,
          COUNT(DISTINCT listingId) as activeListingsLast24h,
          COUNT(CASE WHEN type = 'listing.sold' THEN 1 END) as salesLast24h,
          COUNT(CASE WHEN type = 'listing.viewed' THEN 1 END) as viewsLast24h,
          COUNT(CASE WHEN type = 'listing.contacted' THEN 1 END) as contactsLast24h
        FROM \`analytics_events\`
        WHERE marketId = @marketId
          AND timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 24 HOUR)
      `;

      const options = {
        query,
        location: 'US',
        params: { marketId },
      };

      const [rows] = await this.bigQuery.query(options);
      return rows[0] || {};
    } catch (error) {
      this.logger.error(`Failed to get real-time dashboard for ${marketId}`, error);
      throw error;
    }
  }

  // ============ PRIVATE METHODS ============

  private async insertEventToBigQuery(event: AnalyticsEvent): Promise<void> {
    try {
      const dataset = this.bigQuery.dataset('analytics');
      const table = dataset.table('events');

      await table.insert([event]);
    } catch (error) {
      this.logger.error('Failed to insert event to BigQuery', error);
    }
  }

  private async insertEventsToBigQuery(events: AnalyticsEvent[]): Promise<void> {
    try {
      const dataset = this.bigQuery.dataset('analytics');
      const table = dataset.table('events');

      await table.insert(events);
    } catch (error) {
      this.logger.error('Failed to insert events to BigQuery', error);
    }
  }

  private async cacheEventInRedis(event: AnalyticsEvent): Promise<void> {
    // Will be implemented with Redis
    // const key = `analytics:${event.marketId}:${event.type}`;
    // await this.redis.incr(key);
  }

  private generateEventId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

// ============ INTERFACES ============

export interface AnalyticsEvent {
  type: string; // 'listing.viewed', 'listing.contacted', 'listing.sold', etc.
  marketId: string;
  userId?: string;
  listingId?: string;
  sellerId?: string;
  metadata?: Record<string, any>;
  timestamp?: string;
  eventId?: string;
}

export interface DateRange {
  start: string; // ISO 8601
  end: string; // ISO 8601
}

export interface MarketStats {
  totalEvents: number;
  uniqueUsers: number;
  uniqueListings: number;
  views: number;
  contacts: number;
  sales: number;
  avgPrice: number;
  maxPrice: number;
  minPrice: number;
}

export interface ListingStats {
  listingId: string;
  totalInteractions: number;
  views: number;
  contacts: number;
  saves: number;
  sales: number;
  uniqueUsers: number;
  activeHours: number;
}

export interface CategoryTrend {
  category: string;
  eventCount: number;
  views: number;
  sales: number;
  avgPrice: number;
  uniqueUsers: number;
}

export interface SellerStats {
  sellerId: string;
  totalListings: number;
  totalViews: number;
  totalContacts: number;
  totalSales: number;
  avgPrice: number;
  activeDays: number;
}

export interface UserBehavior {
  userId: string;
  totalActions: number;
  viewedListings: number;
  contactedListings: number;
  savedListings: number;
  purchases: number;
  preferredCategories: string[];
  firstAction: string;
  lastAction: string;
}

export interface ListingRanking {
  listingId: string;
  views: number;
  contacts: number;
  sales: number;
  conversionRate: number;
}

export interface SellerRanking {
  sellerId: string;
  activeListings: number;
  sales: number;
  totalViews: number;
  conversionRate: number;
  avgPrice: number;
}

export interface MarketReport {
  marketId: string;
  period: DateRange;
  reportType: 'daily' | 'weekly' | 'monthly';
  generatedAt: Date;
  stats: MarketStats;
  trends: CategoryTrend[];
  topListings: ListingRanking[];
  topSellers: SellerRanking[];
}

export interface RealtimeDashboard {
  eventsLast24h: number;
  activeUsersLast24h: number;
  activeListingsLast24h: number;
  salesLast24h: number;
  viewsLast24h: number;
  contactsLast24h: number;
}
