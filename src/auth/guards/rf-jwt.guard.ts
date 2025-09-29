import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class RFJwtAuthGuard extends AuthGuard('rf-jwt') {}
