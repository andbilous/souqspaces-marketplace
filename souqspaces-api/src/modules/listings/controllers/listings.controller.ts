import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  UseGuards,
  Logger,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ListingsService } from '../services/listings.service';
import { ListingsQueryDto } from '../dto/listings-query.dto';
import { PaginationDto, PaginatedResponse } from '../../../common/dto/pagination.dto';
import { JwtAccessGuard } from '../../auth/guards/jwt-access.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { Roles } from '../../auth/decorators/roles.decorator';
import type { Listing } from '@prisma/client';

@ApiTags('listings')
@Controller('listings')
export class ListingsController {
  private readonly logger = new Logger(ListingsController.name);

  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  @ApiOperation({ summary: 'List available listings with pagination and filters' })
  @ApiOkResponse({ description: 'Paginated list of listings' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'city', required: false })
  @ApiQuery({ name: 'search', required: false })
  async findAll(
    @Query() query: ListingsQueryDto & PaginationDto,
  ): Promise<PaginatedResponse<Listing>> {
    try {
      const skip = query.skip;
      const take = query.limit || 20;

      this.logger.debug(`Fetching listings: skip=${skip}, take=${take}, filters=${JSON.stringify(query)}`);

      const [data, total] = await Promise.all([
        this.listingsService.findAll({ ...query, skip, take }),
        this.listingsService.count(query),
      ]);

      this.logger.log(`Fetched ${data.length} listings out of ${total} total`);

      return {
        data,
        total,
        page: query.page || 1,
        limit: take,
        totalPages: Math.ceil(total / take),
      };
    } catch (error) {
      this.logger.error(`Error fetching listings: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to fetch listings');
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single listing by ID' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ description: 'Listing details' })
  async findOne(@Param('id') id: string): Promise<Listing> {
    try {
      this.logger.debug(`Fetching listing: ${id}`);
      const listing = await this.listingsService.findOne(id);
      this.logger.log(`Listing ${id} fetched successfully`);
      return listing;
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(`Listing not found: ${id}`);
        throw error;
      }
      this.logger.error(`Error fetching listing ${id}: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to fetch listing');
    }
  }

  // ============ MODERATION ENDPOINTS ============

  @Post(':id/approve')
  @UseGuards(JwtAccessGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Approve a listing for publication' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ description: 'Listing approved' })
  async approveListing(@Param('id') id: string): Promise<{ success: boolean; message: string }> {
    try {
      this.logger.log(`Admin approving listing: ${id}`);
      await this.listingsService.updateStatus(id, 'ACTIVE');
      this.logger.log(`Listing ${id} approved successfully`);
      return { success: true, message: 'Listing approved' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(`Cannot approve - listing not found: ${id}`);
        throw error;
      }
      this.logger.error(`Error approving listing ${id}: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to approve listing');
    }
  }

  @Post(':id/reject')
  @UseGuards(JwtAccessGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Reject a listing' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ description: 'Listing rejected' })
  async rejectListing(@Param('id') id: string): Promise<{ success: boolean; message: string }> {
    try {
      this.logger.log(`Admin rejecting listing: ${id}`);
      await this.listingsService.delete(id);
      this.logger.log(`Listing ${id} rejected and deleted`);
      return { success: true, message: 'Listing rejected' };
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(`Cannot reject - listing not found: ${id}`);
        throw error;
      }
      this.logger.error(`Error rejecting listing ${id}: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to reject listing');
    }
  }
}
