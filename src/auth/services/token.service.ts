import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { IUserQueryService } from 'src/user/services/interfaces';
import { USER_TOKENS } from 'src/user/constants';
import * as bcrypt from 'bcrypt'
import { ITokenService } from './interfaces';

@Injectable()
export class TokenService implements ITokenService {
  constructor(
    @Inject(USER_TOKENS.SERVICES.QUERY_SERVICE)
    private userQueryService: IUserQueryService,
    private jwtService: JwtService,
  ) {}

  async getTokens(userId: string, email: string) {
    const payload = { sub: userId, email };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_AT_SECRET || 'at-jwt-secret',
      expiresIn: process.env.AT_EXPRRES_IN || '15m',
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'rf-jwt-secret',
      expiresIn: process.env.RF_EXPRRES_IN || '7d',
    });

    return { accessToken, refreshToken };
  }



}
