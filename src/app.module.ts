import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ATJwtAuthGuard } from './auth/guards';
import { ThrottlerModule } from '@nestjs/throttler';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { MailModule } from './mail/mail.module';
import { VerificationTokenModule } from './verification-token/verification-token.module';
import { ThrottlerUserGuard } from './common/guards/throttler-user.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 100,
      },
    ]),
    PrismaModule,
    AuthModule, 
    UserModule, MailModule, VerificationTokenModule, 
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ATJwtAuthGuard
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerUserGuard
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor
    }
  ],
})
export class AppModule {}
