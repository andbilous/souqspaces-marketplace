import { Controller, Get, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import type { TokenPayload } from '../auth/auth.service';
import { UsersService } from './users.service';

type AuthenticatedRequest = Request & { user?: TokenPayload };

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(AuthGuard('jwt-access'))
  async getProfile(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Missing authenticated user context');
    }
    return this.usersService.getCurrentUserProfile(userId);
  }
}
