import { Inject, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { USER_TOKENS } from 'src/user/constants';
import type{ IUserQueryService } from 'src/user/services/interfaces';

@Injectable()
export class ATJwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject(USER_TOKENS.SERVICES.QUERY_SERVICE)
    private readonly userQueryservice: IUserQueryService
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.AT_JWT_SECRET || 'at-jwt-secret',
    });
  }

  async validate(payload: any) {
    const user = await this.userQueryservice.getUserById(payload.sub)
    return user
  }
}
