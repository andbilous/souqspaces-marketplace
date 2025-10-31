import { Body, Controller, Get, Post, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Throttle } from '@nestjs/throttler';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { AuthService, AuthTokens, TokenPayload } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { UsersService, SanitizedUser } from '../users/users.service';
import type { User } from '@prisma/client';

type LocalAuthRequest = Request & { user?: User };
type AccessTokenRequest = Request & { user?: TokenPayload };

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('register')
  @ApiOperation({ summary: 'Register a new user account' })
  @ApiOkResponse({ description: 'Registered user with issued tokens' })
  async register(@Body() dto: RegisterDto): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    return this.authService.register(dto);
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @ApiOperation({ summary: 'Authenticate with email and password' })
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({ description: 'Authenticated user with issued tokens' })
  @UseGuards(AuthGuard('local'))
  async login(
    @Body() _dto: LoginDto,
    @Req() req: LocalAuthRequest,
  ): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    if (!req.user) {
      throw new UnauthorizedException('Authentication failed');
    }
    return this.authService.login(req.user);
  }

  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access and refresh tokens' })
  @ApiBody({ type: RefreshTokenDto })
  @ApiOkResponse({ description: 'Refreshed user tokens' })
  async refresh(@Body() dto: RefreshTokenDto): Promise<{ user: SanitizedUser; tokens: AuthTokens }> {
    return this.authService.refreshTokens(dto);
  }

  @Post('logout')
  @ApiOperation({ summary: 'Invalidate current refresh token' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard('jwt-access'))
  async logout(@Req() req: AccessTokenRequest): Promise<void> {
    const userId = req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Missing authenticated user context');
    }
    await this.authService.logout(userId);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get profile of currently authenticated user' })
  @ApiBearerAuth()
  @ApiOkResponse({ description: 'Current user profile' })
  @UseGuards(AuthGuard('jwt-access'))
  async me(@Req() req: AccessTokenRequest): Promise<SanitizedUser> {
    const userId = req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Missing authenticated user context');
    }
    return this.usersService.getCurrentUserProfile(userId);
  }
}
