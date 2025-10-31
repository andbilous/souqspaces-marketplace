import { Injectable, NotFoundException } from '@nestjs/common';
import { ListingsRepository } from '../listings.repository';
import { ListingsQueryDto } from '../dto/listings-query.dto';
import type { Listing, Prisma } from '@prisma/client';

type ListingWhereInput = Prisma.ListingWhereInput;

@Injectable()
export class ListingsService {
  constructor(private readonly listingsRepository: ListingsRepository) {}

  private buildWhere(query: ListingsQueryDto): ListingWhereInput {
    const where: ListingWhereInput = {};

    if (query.category) {
      where.category = { is: { name: query.category } };
    }

    if (query.status) {
      where.status = query.status;
    }

    if (query.search) {
      const search = query.search.trim();
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return where;
  }

  async findAll(query: ListingsQueryDto & { skip?: number; take?: number }): Promise<Listing[]> {
    const where = this.buildWhere(query);

    return this.listingsRepository.findMany({
      where,
      skip: query.skip,
      take: query.take,
      include: {
        property: true,
        vehicle: true,
        media: true,
      },
      orderBy: { publishedAt: 'desc' },
    });
  }

  async count(query: ListingsQueryDto): Promise<number> {
    const where = this.buildWhere(query);
    return this.listingsRepository.count({ where });
  }

  async findOne(id: string): Promise<Listing> {
    const listing = await this.listingsRepository.findById(id, {
      include: {
        property: true,
        vehicle: true,
        media: true,
        seller: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!listing) {
      throw new NotFoundException('Listing not found');
    }

    return listing;
  }

  async updateStatus(id: string, status: string): Promise<Listing> {
    const listing = await this.listingsRepository.findById(id);
    if (!listing) {
      throw new NotFoundException('Listing not found');
    }

    return this.listingsRepository.update(id, { status: status as never });
  }

  async delete(id: string): Promise<void> {
    const listing = await this.listingsRepository.findById(id);
    if (!listing) {
      throw new NotFoundException('Listing not found');
    }

    await this.listingsRepository.delete(id);
  }
}
