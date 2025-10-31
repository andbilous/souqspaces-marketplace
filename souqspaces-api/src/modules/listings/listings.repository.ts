import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import type { Listing, Prisma } from '@prisma/client';

type ListingFindManyArgs = Prisma.ListingFindManyArgs;
type ListingFindUniqueArgs = Prisma.ListingFindUniqueArgs;
type ListingCreateInput = Prisma.ListingCreateInput;
type ListingUpdateInput = Prisma.ListingUpdateInput;

@Injectable()
export class ListingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findMany(params: ListingFindManyArgs): Promise<Listing[]> {
    return this.prisma.listing.findMany(params);
  }

  async findById(
    id: string,
    args: Omit<ListingFindUniqueArgs, 'where'> = {},
  ): Promise<Listing | null> {
    return this.prisma.listing.findUnique({
      where: { id },
      ...args,
    });
  }

  async create(data: ListingCreateInput): Promise<Listing> {
    return this.prisma.listing.create({ data });
  }

  async update(id: string, data: ListingUpdateInput): Promise<Listing> {
    return this.prisma.listing.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Listing> {
    return this.prisma.listing.delete({
      where: { id },
    });
  }

  async count(params: any): Promise<number> {
    return this.prisma.listing.count(params);
  }
}
