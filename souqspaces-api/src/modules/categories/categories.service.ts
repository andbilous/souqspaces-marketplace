import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CategoryConfig, CategoryField } from '../../common/interfaces/market.interface';

/**
 * Service for managing dynamic categories per market
 * Note: PrismaService will be injected after module setup
 */
@Injectable()
export class CategoriesService {
  private prisma: any; // Will be set via dependency injection

  /**
   * Get category by ID
   */
  async getCategoryById(categoryId: string): Promise<CategoryConfig> {
    const category = await this.prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      throw new NotFoundException(`Category ${categoryId} not found`);
    }

    return this.formatCategory(category);
  }

  /**
   * Get categories for market
   */
  async getCategoriesForMarket(marketId: string): Promise<CategoryConfig[]> {
    const categories = await this.prisma.category.findMany({
      where: { marketId, isActive: true },
      orderBy: { order: 'asc' },
    });

    return categories.map(c => this.formatCategory(c));
  }

  /**
   * Get category by slug
   */
  async getCategoryBySlug(marketId: string, slug: string): Promise<CategoryConfig> {
    const category = await this.prisma.category.findFirst({
      where: { marketId, slug },
    });

    if (!category) {
      throw new NotFoundException(`Category ${slug} not found in market ${marketId}`);
    }

    return this.formatCategory(category);
  }

  /**
   * Create category
   */
  async createCategory(
    marketId: string,
    data: {
      name: string;
      slug: string;
      description?: string;
      icon?: string;
      fields: CategoryField[];
      parentId?: string;
    },
  ): Promise<CategoryConfig> {
    // Validate slug
    if (!/^[a-z0-9-]+$/.test(data.slug)) {
      throw new BadRequestException('Slug must contain only lowercase letters, numbers, and hyphens');
    }

    // Check if slug already exists in market
    const existing = await this.prisma.category.findFirst({
      where: { marketId, slug: data.slug },
    });

    if (existing) {
      throw new BadRequestException(`Category with slug ${data.slug} already exists in this market`);
    }

    const category = await this.prisma.category.create({
      data: {
        marketId,
        name: data.name,
        slug: data.slug,
        description: data.description,
        icon: data.icon,
        fields: data.fields,
        parentId: data.parentId,
        isActive: true,
      },
    });

    return this.formatCategory(category);
  }

  /**
   * Update category
   */
  async updateCategory(
    categoryId: string,
    data: Partial<{
      name: string;
      description: string;
      icon: string;
      fields: CategoryField[];
      isActive: boolean;
    }>,
  ): Promise<CategoryConfig> {
    const category = await this.prisma.category.update({
      where: { id: categoryId },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.description && { description: data.description }),
        ...(data.icon && { icon: data.icon }),
        ...(data.fields && { fields: data.fields }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
    });

    return this.formatCategory(category);
  }

  /**
   * Delete category
   */
  async deleteCategory(categoryId: string): Promise<void> {
    // Check if category has listings
    const listingsCount = await this.prisma.listing.count({
      where: { categoryId },
    });

    if (listingsCount > 0) {
      throw new BadRequestException(`Cannot delete category with ${listingsCount} listings`);
    }

    await this.prisma.category.delete({
      where: { id: categoryId },
    });
  }

  /**
   * Validate listing data against category fields
   */
  async validateListingData(categoryId: string, data: Record<string, any>): Promise<{ valid: boolean; errors: string[] }> {
    const category = await this.getCategoryById(categoryId);
    const errors: string[] = [];

    // Validate each field
    for (const field of category.fields) {
      const value = data[field.name];

      // Check required fields
      if (field.required && (value === undefined || value === null || value === '')) {
        errors.push(`${field.label} is required`);
        continue;
      }

      if (value === undefined || value === null) {
        continue;
      }

      // Validate field type
      switch (field.type) {
        case 'number':
          if (typeof value !== 'number') {
            errors.push(`${field.label} must be a number`);
          }
          if (field.validation?.min && value < field.validation.min) {
            errors.push(`${field.label} must be at least ${field.validation.min}`);
          }
          if (field.validation?.max && value > field.validation.max) {
            errors.push(`${field.label} must be at most ${field.validation.max}`);
          }
          break;

        case 'text':
          if (typeof value !== 'string') {
            errors.push(`${field.label} must be text`);
          }
          break;

        case 'select':
        case 'multiselect':
          if (field.options) {
            const values = field.type === 'multiselect' ? value : [value];
            for (const v of values) {
              if (!field.options.includes(v)) {
                errors.push(`${field.label} has invalid value: ${v}`);
              }
            }
          }
          break;

        case 'boolean':
          if (typeof value !== 'boolean') {
            errors.push(`${field.label} must be true or false`);
          }
          break;

        case 'date':
          if (!(value instanceof Date) && typeof value !== 'string') {
            errors.push(`${field.label} must be a valid date`);
          }
          break;
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  /**
   * Get category fields
   */
  async getCategoryFields(categoryId: string): Promise<CategoryField[]> {
    const category = await this.getCategoryById(categoryId);
    return category.fields;
  }

  /**
   * Format category data
   */
  private formatCategory(category: any): CategoryConfig {
    return {
      id: category.id,
      marketId: category.marketId,
      name: category.name,
      slug: category.slug,
      description: category.description,
      fields: category.fields as CategoryField[],
      validation: category.validation || {},
      isActive: category.isActive,
    };
  }
}
