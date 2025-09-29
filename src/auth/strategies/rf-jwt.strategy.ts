import { Inject, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { USER_TOKENS } from 'src/user/constants';
import type { IUserQueryService } from 'src/user/services/interfaces';

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'rf-jwt',
) {
  constructor(
    @Inject(USER_TOKENS.SERVICES.QUERY_SERVICE)
    private readonly userQueryservice: IUserQueryService
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_REFRESH_SECRET || 'rf-jwt-secret',
      passReqToCallback: true,
    });
  }

  async validate(req: any, payload: any) {
    const user = await this.userQueryservice.getUserById(payload.sub)
    return user
  }
}
