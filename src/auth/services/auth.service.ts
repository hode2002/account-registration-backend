import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { IUserCommandService, IUserQueryService } from 'src/user/services/interfaces';
import { USER_TOKENS } from 'src/user/constants';
import * as bcrypt from 'bcrypt'
import type { IAuthService, ITokenService } from './interfaces';
import { AUTH_TOKENS } from '../constants';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { User, UserStatus } from 'generated/prisma';
import type { IVerificationTokenService } from 'src/verification-token/interfaces';
import { VERIFICATION_TOKEN } from 'src/verification-token/constants';
import type { IMailService } from 'src/mail/interfaces';
import { MAIL_TOKEN } from 'src/mail/constants';

@Injectable()
export class AuthService  implements IAuthService {
  constructor(
    @Inject(USER_TOKENS.SERVICES.QUERY_SERVICE)
    private readonly userQueryService: IUserQueryService,
    @Inject(USER_TOKENS.SERVICES.COMMAND_SERVICE)
    private readonly userCommandService: IUserCommandService,
    @Inject(AUTH_TOKENS.SERVICES.TOKEN_SERVICE)
    private readonly jwtTokenService: ITokenService,
    @Inject(VERIFICATION_TOKEN.SERVICES.VERIFICATION_SERVICE)
    private readonly verificationTokenService: IVerificationTokenService,
    @Inject(MAIL_TOKEN.SERVICES.MAIL_SERVICE)
    private readonly mailService: IMailService
  ) {}

   async validateUser(email: string, pass: string): Promise<User | null> {
    const user = await this.userQueryService.getUserByEmail(email);
    if (!user) return null;

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) return null;

    return user
  }

   async register(registerDto: RegisterDto) {
    const {email, password} = registerDto

    const existing = await this.userQueryService.getUserByEmail(email);
    if (existing) {
      throw new BadRequestException('Email already registered');
    }

    const user = await this.userCommandService.create({
        email, password
    });

    const { token } = await this.generateVerificationToken(user.id)
    await this.mailService.sendUserActivationEmail(user.email, token);

    return user;
  }


  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new NotFoundException('User not found!');
    }

    if(user.status === UserStatus.INACTIVE) {
      throw new ForbiddenException('Pls active account!')
    }

    const tokens = await this.jwtTokenService.getTokens(user.id, user.email);
    return { user, tokens };
  }

  async generateVerificationToken(userId: string) {
    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 5); // 5mins

    return this.verificationTokenService.create(userId, token, expiresAt);
  }

  async verifyEmail(token: string) {
    const tokenEntity = await this.verificationTokenService.findByToken(token);

    await Promise.all([
      this.userCommandService.updateUser(tokenEntity.userId, { status: 'ACTIVE' }),
      this.verificationTokenService.remove(token)
    ])

    return { success: true, message: 'Account activated successfully' };
  }
  
}
