import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { IMailService } from './interfaces';

@Injectable()
export class MailService implements IMailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendUserActivationEmail(email: string, token: string) {
    const url = `${process.env.APP_URL}/auth/verify-email?token=${token}`;

    await this.mailerService.sendMail({
      to: email,
      subject: 'Activate your account',
      html: `
        <h3>Welcome!</h3>
        <p>Click the link below to activate your account:</p>
        <a href="${url}">${url}</a>
      `,
    });
  }
}
