import { Module } from '@nestjs/common';
import { ListingsController } from './controllers/listings.controller';
import { ListingsService } from './services/listings.service';
import { ListingsRepository } from './listings.repository';

@Module({
  controllers: [ListingsController],
  providers: [ListingsService, ListingsRepository],
  exports: [ListingsService],
})
export class ListingsModule {}
