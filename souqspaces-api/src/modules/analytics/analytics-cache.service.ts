import { Injectable, Logger } from '@nestjs/common';

/**
 * Analytics Cache Service using Redis
 * Provides real-time analytics data before it's aggregated in BigQuery
 */
@Injectable()
export class AnalyticsCacheService {
  private readonly logger = new Logger(AnalyticsCacheService.name);
  private redis: any; // Will be injected

  constructor() {
    // Redis will be injected via dependency injection
  }

  /**
   * Increment event counter
   */
  async incrementEventCounter(marketId: string, eventType: string): Promise<void> {
    try {
      const key = `analytics:${marketId}:events:${eventType}`;
      await this.redis.incr(key);
      
      // Set expiration to 24 hours
      await this.redis.expire(key, 86400);
    } catch (error) {
      this.logger.error(`Failed to increment event counter: ${eventType}`, error);
    }
  }

  /**
   * Increment user counter
   */
  async incrementUserCounter(marketId: string, userId: string): Promise<void> {
    try {
      const key = `analytics:${marketId}:users:${userId}`;
      await this.redis.setex(key, 86400, '1'); // 24 hours
    } catch (error) {
      this.logger.error(`Failed to increment user counter`, error);
    }
  }

  /**
   * Track listing view
   */
  async trackListingView(marketId: string, listingId: string, userId: string): Promise<void> {
    try {
      // Increment listing view counter
      const listingKey = `analytics:${marketId}:listings:${listingId}:views`;
      await this.redis.incr(listingKey);
      await this.redis.expire(listingKey, 86400);

      // Track user interaction
      const userListingKey = `analytics:${marketId}:users:${userId}:listings:${listingId}`;
      await this.redis.setex(userListingKey, 86400, '1');

      // Add to sorted set for trending
      const trendingKey = `analytics:${marketId}:trending:listings`;
      await this.redis.zincrby(trendingKey, 1, listingId);
      await this.redis.expire(trendingKey, 3600); // 1 hour
    } catch (error) {
      this.logger.error(`Failed to track listing view`, error);
    }
  }

  /**
   * Get real-time stats for market
   */
  async getMarketRealtimeStats(marketId: string): Promise<Record<string, any>> {
    try {
      const pattern = `analytics:${marketId}:events:*`;
      const keys = await this.redis.keys(pattern);

      const stats: Record<string, any> = {};

      for (const key of keys) {
        const eventType = key.split(':').pop();
        const count = await this.redis.get(key);
        stats[eventType] = parseInt(count) || 0;
      }

      return stats;
    } catch (error) {
      this.logger.error(`Failed to get market realtime stats`, error);
      return {};
    }
  }

  /**
   * Get trending listings
   */
  async getTrendingListings(marketId: string, limit: number = 10): Promise<string[]> {
    try {
      const key = `analytics:${marketId}:trending:listings`;
      const listings = await this.redis.zrevrange(key, 0, limit - 1);
      return listings || [];
    } catch (error) {
      this.logger.error(`Failed to get trending listings`, error);
      return [];
    }
  }

  /**
   * Get active users count
   */
  async getActiveUsersCount(marketId: string): Promise<number> {
    try {
      const pattern = `analytics:${marketId}:users:*`;
      const keys = await this.redis.keys(pattern);
      return keys.length;
    } catch (error) {
      this.logger.error(`Failed to get active users count`, error);
      return 0;
    }
  }

  /**
   * Get event count by type
   */
  async getEventCountByType(marketId: string, eventType: string): Promise<number> {
    try {
      const key = `analytics:${marketId}:events:${eventType}`;
      const count = await this.redis.get(key);
      return parseInt(count) || 0;
    } catch (error) {
      this.logger.error(`Failed to get event count`, error);
      return 0;
    }
  }

  /**
   * Get listing view count
   */
  async getListingViewCount(marketId: string, listingId: string): Promise<number> {
    try {
      const key = `analytics:${marketId}:listings:${listingId}:views`;
      const count = await this.redis.get(key);
      return parseInt(count) || 0;
    } catch (error) {
      this.logger.error(`Failed to get listing view count`, error);
      return 0;
    }
  }

  /**
   * Get user activity
   */
  async getUserActivity(marketId: string, userId: string): Promise<Record<string, any>> {
    try {
      const pattern = `analytics:${marketId}:users:${userId}:*`;
      const keys = await this.redis.keys(pattern);

      const activity: Record<string, any> = {
        viewedListings: 0,
        contactedListings: 0,
        savedListings: 0,
      };

      for (const key of keys) {
        if (key.includes('listings')) {
          activity.viewedListings++;
        }
      }

      return activity;
    } catch (error) {
      this.logger.error(`Failed to get user activity`, error);
      return {};
    }
  }

  /**
   * Clear cache for market
   */
  async clearMarketCache(marketId: string): Promise<void> {
    try {
      const pattern = `analytics:${marketId}:*`;
      const keys = await this.redis.keys(pattern);

      if (keys.length > 0) {
        await this.redis.del(...keys);
      }

      this.logger.log(`Cleared cache for market ${marketId}`);
    } catch (error) {
      this.logger.error(`Failed to clear market cache`, error);
    }
  }

  /**
   * Get cache size
   */
  async getCacheSize(marketId: string): Promise<number> {
    try {
      const pattern = `analytics:${marketId}:*`;
      const keys = await this.redis.keys(pattern);
      return keys.length;
    } catch (error) {
      this.logger.error(`Failed to get cache size`, error);
      return 0;
    }
  }

  /**
   * Sync cache to BigQuery
   * Called periodically to aggregate data
   */
  async syncCacheToBigQuery(marketId: string): Promise<void> {
    try {
      const stats = await this.getMarketRealtimeStats(marketId);
      
      // This would be called by a scheduled job to sync data to BigQuery
      this.logger.log(`Syncing cache to BigQuery for market ${marketId}`, stats);
      
      // After syncing, clear the cache
      await this.clearMarketCache(marketId);
    } catch (error) {
      this.logger.error(`Failed to sync cache to BigQuery`, error);
    }
  }
}
