import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { MAIL_TOKEN } from './constants';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS,
        },
      },
    }),
  ],
  providers: [
    {
      provide: MAIL_TOKEN.SERVICES.MAIL_SERVICE,
      useClass: MailService
    }
  ],
  exports: [MAIL_TOKEN.SERVICES.MAIL_SERVICE],
})
export class MailModule {}
