import { BadRequestException, Injectable } from '@nestjs/common';
import { VerificationTokenQueryRepository, VerificationTokenCommandRepository } from './repositories';
import { VerificationToken } from 'generated/prisma';
import { IVerificationTokenService } from './interfaces';

@Injectable()
export class VerificationTokenService implements IVerificationTokenService {
  constructor(
    private readonly tokenCommandRepo: VerificationTokenCommandRepository,
    private readonly tokenQueryRepo: VerificationTokenQueryRepository,
  ) {}

  async create(userId: string, token: string, expiresAt: Date): Promise<VerificationToken> {
    return this.tokenCommandRepo.create(userId, token, expiresAt);
  }

  async remove(token: string): Promise<VerificationToken> {
    return this.tokenCommandRepo.remove(token);
  }

  async findByUserId(userId: string): Promise<VerificationToken | null> {
    return this.tokenQueryRepo.findByUserId(userId);
  }

  async findByToken(token: string): Promise<VerificationToken> {
    const tokenEntity = await this.tokenQueryRepo.findByToken(token);

    if (!tokenEntity) {
      throw new BadRequestException('Token is invalid');
    }

    if (tokenEntity.expiresAt < new Date()) {
      throw new BadRequestException('Token has expired');
    }

    return tokenEntity;
  }
}
