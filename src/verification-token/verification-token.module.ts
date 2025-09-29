import { Module } from '@nestjs/common';
import { VerificationTokenService } from './verification-token.service';
import { VERIFICATION_TOKEN } from './constants';
import { VerificationTokenCommandRepository, VerificationTokenQueryRepository } from './repositories';

@Module({
  providers: [
    VerificationTokenCommandRepository,
    VerificationTokenQueryRepository,
    {
      provide: VERIFICATION_TOKEN.SERVICES.VERIFICATION_SERVICE,
      useClass: VerificationTokenService
    },
  ],
  exports: [
    VERIFICATION_TOKEN.SERVICES.VERIFICATION_SERVICE,
  ]
})
export class VerificationTokenModule {}
