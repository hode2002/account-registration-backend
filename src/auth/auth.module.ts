import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { UserModule } from 'src/user/user.module';
import { ATJwtStrategy, RefreshTokenStrategy } from './strategies';
import { AUTH_TOKENS } from './constants';
import { AuthService } from './services/auth.service';
import { TokenService } from './services/token.service';
import { VerificationTokenModule } from 'src/verification-token/verification-token.module';
import { MAIL_TOKEN } from 'src/mail/constants';
import { MailModule } from 'src/mail/mail.module';


@Module({
  imports: [
    UserModule,
    PassportModule,
    VerificationTokenModule,
    MailModule,
    JwtModule.register({}),
  ],
  providers: [ATJwtStrategy, RefreshTokenStrategy,
    {
      provide: AUTH_TOKENS.SERVICES.AUTH_SERVICE,
      useClass: AuthService
    },
    {
      provide: AUTH_TOKENS.SERVICES.TOKEN_SERVICE,
      useClass: TokenService
    },
  ],
  exports: [AUTH_TOKENS.SERVICES.AUTH_SERVICE, AUTH_TOKENS.SERVICES.TOKEN_SERVICE],
})
export class AuthModule {}
