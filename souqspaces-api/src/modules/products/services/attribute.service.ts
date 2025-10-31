import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { CreateAttributeDto, CreateCategoryAttributeDto, ProductAttributeValueDto, AttributeTypeEnum } from '../dto/attribute.dto';

@Injectable()
export class AttributeService {
  constructor(private prisma: PrismaService) {}

  /**
   * Create new attribute with validation rules
   */
  async createAttribute(dto: CreateAttributeDto) {
    const attribute = await this.prisma.attribute.create({
      data: {
        name: dto.name,
        label: dto.label,
        type: dto.type,
        unit: dto.unit,
        validationRules: (dto.validationRules || {}) as any,
        options: {
          create: (dto.options || []).map((opt, idx) => ({
            value: opt.value,
            label: opt.label,
            sortOrder: opt.sortOrder ?? idx
          }))
        }
      },
      include: { options: true }
    });

    return attribute;
  }

  /**
   * Get attribute by ID with options
   */
  async getAttributeById(id: string) {
    const attribute = await this.prisma.attribute.findUnique({
      where: { id },
      include: { options: true }
    });

    if (!attribute) {
      throw new NotFoundException(`Attribute ${id} not found`);
    }

    return attribute;
  }

  /**
   * Add attribute to category
   */
  async addAttributeToCategory(categoryId: string, dto: CreateCategoryAttributeDto) {
    // Verify attribute exists
    await this.getAttributeById(dto.attributeId);

    // Check if already added
    const existing = await this.prisma.categoryAttribute.findUnique({
      where: {
        categoryId_attributeId: {
          categoryId,
          attributeId: dto.attributeId
        }
      }
    });

    if (existing) {
      throw new BadRequestException('Attribute already added to this category');
    }

    return await this.prisma.categoryAttribute.create({
      data: {
        categoryId,
        attributeId: dto.attributeId,
        isRequired: dto.isRequired ?? false,
        isFilterable: dto.isFilterable ?? false,
        isSearchable: dto.isSearchable ?? false,
        sortOrder: dto.sortOrder ?? 0
      },
      include: {
        attribute: { include: { options: true } }
      }
    });
  }

  /**
   * Get all attributes for a category
   */
  async getCategoryAttributes(categoryId: string) {
    return await this.prisma.categoryAttribute.findMany({
      where: { categoryId },
      include: {
        attribute: {
          include: { options: true }
        }
      },
      orderBy: { sortOrder: 'asc' }
    });
  }

  /**
   * Validate product attributes against category schema
   */
  async validateProductAttributes(categoryId: string, attributes: ProductAttributeValueDto[]) {
    const categoryAttrs = await this.getCategoryAttributes(categoryId);
    const errors: string[] = [];

    // Check required attributes
    for (const catAttr of categoryAttrs) {
      if (catAttr.isRequired) {
        const provided = attributes.find(a => a.attributeId === catAttr.attributeId);
        if (!provided || !this.hasValue(provided)) {
          errors.push(`Required attribute "${catAttr.attribute.label}" is missing`);
        }
      }
    }

    // Validate each provided attribute
    for (const attr of attributes) {
      const catAttr = categoryAttrs.find(ca => ca.attributeId === attr.attributeId);
      if (!catAttr) {
        errors.push(`Attribute ${attr.attributeId} is not valid for this category`);
        continue;
      }

      const validationError = await this.validateAttributeValue(catAttr.attribute, attr);
      if (validationError) {
        errors.push(validationError);
      }
    }

    if (errors.length > 0) {
      throw new BadRequestException({ 
        message: 'Attribute validation failed',
        errors 
      });
    }

    return true;
  }

  /**
   * Validate single attribute value against its schema
   */
  private async validateAttributeValue(attribute: any, value: ProductAttributeValueDto): Promise<string | null> {
    const rules = attribute.validationRules || {};

    switch (attribute.type) {
      case AttributeTypeEnum.TEXT:
        if (value.stringValue !== undefined) {
          if (typeof value.stringValue !== 'string') {
            return `${attribute.label} must be text`;
          }
          if (rules.minLength && value.stringValue.length < rules.minLength) {
            return `${attribute.label} must be at least ${rules.minLength} characters`;
          }
          if (rules.maxLength && value.stringValue.length > rules.maxLength) {
            return `${attribute.label} must be at most ${rules.maxLength} characters`;
          }
          if (rules.pattern) {
            const regex = new RegExp(rules.pattern);
            if (!regex.test(value.stringValue)) {
              return `${attribute.label} format is invalid`;
            }
          }
        }
        break;

      case AttributeTypeEnum.NUMBER:
        if (value.numberValue !== undefined) {
          if (typeof value.numberValue !== 'number') {
            return `${attribute.label} must be a number`;
          }
          if (rules.min !== undefined && value.numberValue < rules.min) {
            return `${attribute.label} must be at least ${rules.min} ${attribute.unit || ''}`.trim();
          }
          if (rules.max !== undefined && value.numberValue > rules.max) {
            return `${attribute.label} must be at most ${rules.max} ${attribute.unit || ''}`.trim();
          }
        }
        break;

      case AttributeTypeEnum.SELECT:
        if (value.selectedOptionId) {
          const option = await this.prisma.attributeOption.findUnique({
            where: { id: value.selectedOptionId }
          });
          if (!option || option.attributeId !== attribute.id) {
            return `Invalid option for ${attribute.label}`;
          }
        }
        break;

      case AttributeTypeEnum.MULTISELECT:
        if (value.multiSelectValues && Array.isArray(value.multiSelectValues)) {
          for (const optionId of value.multiSelectValues) {
            const option = await this.prisma.attributeOption.findUnique({
              where: { id: optionId }
            });
            if (!option || option.attributeId !== attribute.id) {
              return `Invalid option for ${attribute.label}`;
            }
          }
        }
        break;

      case AttributeTypeEnum.BOOLEAN:
        if (value.booleanValue !== undefined && typeof value.booleanValue !== 'boolean') {
          return `${attribute.label} must be boolean`;
        }
        break;

      case AttributeTypeEnum.DATE:
        if (value.dateValue) {
          if (!(value.dateValue instanceof Date) && typeof value.dateValue !== 'string') {
            return `${attribute.label} must be a valid date`;
          }
        }
        break;
    }

    return null;
  }

  /**
   * Check if attribute value is provided
   */
  private hasValue(attr: ProductAttributeValueDto): boolean {
    return !!(
      attr.stringValue ||
      attr.numberValue !== undefined ||
      attr.booleanValue !== undefined ||
      attr.dateValue ||
      attr.selectedOptionId ||
      (attr.multiSelectValues && attr.multiSelectValues.length > 0)
    );
  }

  /**
   * Save product attributes to database
   */
  async saveProductAttributes(productId: string, attributes: ProductAttributeValueDto[]) {
    // Delete existing attributes
    await this.prisma.productAttribute.deleteMany({
      where: { productId }
    });

    // Create new attributes
    for (const attr of attributes) {
      await this.prisma.productAttribute.create({
        data: {
          productId,
          attributeId: attr.attributeId,
          stringValue: attr.stringValue,
          numberValue: attr.numberValue,
          booleanValue: attr.booleanValue,
          dateValue: attr.dateValue,
          selectedOptionId: attr.selectedOptionId,
          multiSelectValues: attr.multiSelectValues
        }
      });
    }
  }

  /**
   * Get product attributes
   */
  async getProductAttributes(productId: string) {
    return await this.prisma.productAttribute.findMany({
      where: { productId },
      include: {
        attribute: { include: { options: true } },
        selectedOption: true
      },
      orderBy: { attribute: { name: 'asc' } }
    });
  }

  /**
   * Update product attributes
   */
  async updateProductAttributes(productId: string, attributes: ProductAttributeValueDto[]) {
    await this.saveProductAttributes(productId, attributes);
    return await this.getProductAttributes(productId);
  }
}
