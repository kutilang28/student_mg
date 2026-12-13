import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const clientKey = request.headers['x-api-key'];
    const validKey = process.env.APP_API_KEY || 'rahasia-kampus-2026';

    if (!clientKey || clientKey !== validKey) {
      throw new UnauthorizedException(
        'Akses ditolak: header x-api-key tidak valid atau tidak disertakan.',
      );
    }

    return true;
  }
}