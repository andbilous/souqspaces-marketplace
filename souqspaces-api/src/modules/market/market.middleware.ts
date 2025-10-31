import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * Multi-tenant middleware for detecting market from domain or header
 */
@Injectable()
export class MarketMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const host = req.headers.host || '';
    let marketCode = 'default';

    // Detect market from domain
    if (host.includes('souqspaces.om')) {
      marketCode = 'oman';
    } else if (host.includes('souqspaces.ae')) {
      marketCode = 'uae';
    } else if (host.includes('souqspaces.sa')) {
      marketCode = 'saudi';
    } else if (host.includes('localhost') || host.includes('127.0.0.1')) {
      // Development: use header or default
      marketCode = req.headers['x-market'] as string || 'oman';
    }

    // Store market in request
    (req as any).marketCode = marketCode;
    (req as any).marketId = marketCode; // Will be resolved to ID by service

    next();
  }
}

/**
 * Extend Express Request type
 */
declare global {
  namespace Express {
    interface Request {
      marketCode?: string;
      marketId?: string;
    }
  }
}
