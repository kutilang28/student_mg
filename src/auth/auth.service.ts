import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';
import type { JwtUserPayload } from './jwt-auth.guard.js';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(dto: LoginDto) {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@kampus.ac.id';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (
      dto.email.trim().toLowerCase() !== adminEmail.toLowerCase() ||
      dto.password !== adminPassword
    ) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const payload: JwtUserPayload = {
      sub: 1,
      email: adminEmail,
      name: 'Admin Akademik',
      role: 'ADMIN',
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      access_token,
      user: {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      },
    };
  }
}
