import { Injectable, NotFoundException } from '@nestjs/common';
import type { User, Prisma } from '@prisma/client';

type UserCreateInput = Prisma.UserCreateInput;
type UserUpdateInput = Prisma.UserUpdateInput;
import { PrismaService } from '../../database/prisma.service';

export type SanitizedUser = Omit<User, 'password' | 'hashedRefreshToken'>;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: UserCreateInput): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async updateProfile(id: string, data: UserUpdateInput): Promise<User> {
    return this.prisma.user.update({ where: { id }, data });
  }

  async setHashedRefreshToken(userId: string, hashedToken: string | null): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { hashedRefreshToken: hashedToken },
    });
  }

  async clearHashedRefreshToken(userId: string): Promise<void> {
    await this.setHashedRefreshToken(userId, null);
  }

  sanitize(user: User): SanitizedUser {
    const { password, hashedRefreshToken, ...safeUser } = user;
    return safeUser;
  }

  async getCurrentUserProfile(userId: string): Promise<SanitizedUser> {
    const user = await this.findById(userId);
    return this.sanitize(user);
  }
}
