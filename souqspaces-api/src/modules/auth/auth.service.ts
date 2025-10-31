import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService, SanitizedUser } from '../users/users.service';
import type { User } from '@prisma/client';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';

export interface TokenPayload {
  sub: string;
  email: string;
  role: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  private readonly accessExpiresIn: number;
  private readonly refreshExpiresIn: number;
  private readonly accessSecret: string;
  private readonly refreshSecret: string;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    configService: ConfigService,
  ) {
    this.accessExpiresIn = configService.get<number>('jwt.accessToken.expiresIn') ?? 900;
    this.refreshExpiresIn =
      configService.get<number>('jwt.refreshToken.expiresIn') ?? 60 * 60 * 24 * 7;
    this.accessSecret = configService.get<string>('jwt.accessToken.secret') ?? 'changemeaccess';
    this.refreshSecret = configService.get<string>('jwt.refreshToken.secret') ?? 'changemerefresh';
  }

  async register(dto: RegisterDto): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    const existing = await this.usersService.findByEmail(dto.email.toLowerCase());
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await this.hashPassword(dto.password);
    const user = await this.usersService.create({
      email: dto.email.toLowerCase(),
      password: hashedPassword,
      name: dto.name,
      phone: dto.phone,
      locale: dto.locale ?? 'en',
    });

    const tokens = await this.generateTokens(user.id, user.email, user.role);
    await this.setRefreshToken(user.id, tokens.refreshToken);

    return { user: this.usersService.sanitize(user), tokens };
  }

  async login(user: User): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    const tokens = await this.generateTokens(user.id, user.email, user.role);
    await this.setRefreshToken(user.id, tokens.refreshToken);
    return { user: this.usersService.sanitize(user), tokens };
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.usersService.findByEmail(email.toLowerCase());
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async logout(userId: string): Promise<void> {
    await this.usersService.clearHashedRefreshToken(userId);
  }

  async refreshTokens(dto: RefreshTokenDto): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    const { refreshToken } = dto;
    let payload: TokenPayload;
    try {
      payload = await this.jwtService.verifyAsync<TokenPayload>(refreshToken, {
        secret: this.refreshSecret,
      });
    } catch (error) {
      throw new UnauthorizedException('Refresh token invalid');
    }
    const userId = payload.sub;
    const user = await this.usersService.findById(userId);
    if (!user || !user.hashedRefreshToken) {
      throw new UnauthorizedException('Refresh token invalid');
    }

    const matches = await bcrypt.compare(refreshToken, user.hashedRefreshToken);
    if (!matches) {
      throw new UnauthorizedException('Refresh token invalid');
    }

    const tokens = await this.generateTokens(user.id, user.email, user.role);
    await this.setRefreshToken(user.id, tokens.refreshToken);
    return { user: this.usersService.sanitize(user), tokens };
  }

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  private async setRefreshToken(userId: string, refreshToken: string): Promise<void> {
    const hashed = await this.hashPassword(refreshToken);
    await this.usersService.setHashedRefreshToken(userId, hashed);
  }

  private async generateTokens(userId: string, email: string, role: string): Promise<AuthTokens> {
    const payload: TokenPayload = { sub: userId, email, role };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.accessSecret,
      expiresIn: this.accessExpiresIn,
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.refreshSecret,
      expiresIn: this.refreshExpiresIn,
    });

    return { accessToken, refreshToken };
  }
}
