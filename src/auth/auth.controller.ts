import { Controller, Post, Body, UseGuards, Req, Inject, Get, Query } from '@nestjs/common';

import { RFJwtAuthGuard } from './guards';
import { LoginDto } from './dto/login.dto';
import type { IAuthService, ITokenService } from './services/interfaces';
import { AUTH_TOKENS } from './constants';
import { RegisterDto } from './dto/register.dto';
import { Throttle } from '@nestjs/throttler';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor( 
    @Inject(AUTH_TOKENS.SERVICES.AUTH_SERVICE)
    private readonly authService: IAuthService,
    @Inject(AUTH_TOKENS.SERVICES.TOKEN_SERVICE)
    private readonly tokenService: ITokenService
  ) {}

  @Post('login')
  @Public()
  @Throttle({ default: { limit: 3, ttl: 5 * 60 } })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  @Public()
  @Throttle({ default: { limit: 3, ttl: 5 * 60 } })
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }


  @Get('verify-email')
  @Public()
  async verifyEmail(@Query('token') token: string) {
    return this.authService.verifyEmail(token);
  }

  @UseGuards(RFJwtAuthGuard)
  @Post('refresh')
  async refreshTokens(@Req() req: any) {
    const user = req.user;
    return this.tokenService.getTokens(user.userId, user.email);
  }

  @Post('profile')
  async getProfile(@Req() req: any) {
    const user = req.user;
    return this.tokenService.getTokens(user.userId, user.email);
  }
}
