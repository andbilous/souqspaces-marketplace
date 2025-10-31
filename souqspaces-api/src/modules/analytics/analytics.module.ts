import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsCacheService } from './analytics-cache.service';
import { AnalyticsController } from './analytics.controller';

@Module({
  providers: [AnalyticsService, AnalyticsCacheService],
  controllers: [AnalyticsController],
  exports: [AnalyticsService, AnalyticsCacheService],
})
export class AnalyticsModule {}
