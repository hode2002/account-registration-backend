import { Module } from '@nestjs/common';
import { UserCommandService } from './services/user-command.service';
import { UserQueryService } from './services/user-query.service';
import { UserCommandRepository, UserQueryRepository } from './repositories';
import { USER_TOKENS } from './constants';

@Module({
  providers: [
    UserCommandRepository,
    UserQueryRepository,
    {
      provide: USER_TOKENS.SERVICES.COMMAND_SERVICE,
      useClass: UserCommandService
    },
    {
      provide: USER_TOKENS.SERVICES.QUERY_SERVICE,
      useClass: UserQueryService
    },
  ],
  exports: [USER_TOKENS.SERVICES.COMMAND_SERVICE, USER_TOKENS.SERVICES.QUERY_SERVICE],
})
export class UserModule {}
