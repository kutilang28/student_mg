import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

export interface JwtUserPayload {
  sub: number;
  email: string;
  name: string;
  role: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Token JWT tidak ditemukan. Silakan login terlebih dahulu.',
      );
    }

    const token = authHeader.slice(7).trim();
    try {
      const payload = await this.jwtService.verifyAsync<JwtUserPayload>(token, {
        secret: process.env.JWT_SECRET || 'super-secret-jwt-student-2026',
      });
      (request as Request & { user?: JwtUserPayload }).user = payload;
      return true;
    } catch {
      throw new UnauthorizedException(
        'Token JWT tidak valid atau sudah kedaluwarsa.',
      );
    }
  }
}
