import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Req,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { MarketService } from '../market/market.service';
import { JwtAccessGuard } from '../auth/guards/jwt-access.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('categories')
export class CategoriesController {
  constructor(
    private categoriesService: CategoriesService,
    private marketService: MarketService,
  ) {}

  @Get()
  async getCategories(@Req() req: any) {
    const market = await this.marketService.getCurrentMarket();
    return await this.categoriesService.getCategoriesForMarket(market.id);
  }

  @Get(':id')
  async getCategoryById(@Param('id') id: string) {
    return await this.categoriesService.getCategoryById(id);
  }

  @Get('slug/:slug')
  async getCategoryBySlug(@Param('slug') slug: string, @Req() req: any) {
    const market = await this.marketService.getCurrentMarket();
    return await this.categoriesService.getCategoryBySlug(market.id, slug);
  }

  @UseGuards(JwtAccessGuard, RolesGuard)
  @Roles('ADMIN', 'MARKET_ADMIN')
  @Post()
  async createCategory(@Body() dto: CreateCategoryDto, @Req() req: any) {
    const market = await this.marketService.getCurrentMarket();

    if (dto.marketId !== market.id) {
      throw new BadRequestException('Market mismatch');
    }

    return await this.categoriesService.createCategory(market.id, {
      name: dto.name,
      slug: dto.slug,
      description: dto.description,
      icon: dto.icon,
      fields: dto.fields,
      parentId: dto.parentId,
    });
  }

  @UseGuards(JwtAccessGuard, RolesGuard)
  @Roles('ADMIN', 'MARKET_ADMIN')
  @Put(':id')
  async updateCategory(@Param('id') id: string, @Body() dto: Partial<CreateCategoryDto>) {
    return await this.categoriesService.updateCategory(id, {
      name: dto.name,
      description: dto.description,
      fields: dto.fields,
    });
  }

  @UseGuards(JwtAccessGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  async deleteCategory(@Param('id') id: string) {
    await this.categoriesService.deleteCategory(id);
    return { success: true };
  }

  @Post(':id/validate')
  async validateListingData(
    @Param('id') categoryId: string,
    @Body() data: Record<string, any>,
  ) {
    return await this.categoriesService.validateListingData(categoryId, data);
  }

  @Get(':id/fields')
  async getCategoryFields(@Param('id') id: string) {
    return await this.categoriesService.getCategoryFields(id);
  }
}
