
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { VerificationToken } from 'generated/prisma';


@Injectable()
export class VerificationTokenCommandRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, token: string, expiresAt: Date): Promise<VerificationToken> {
    return this.prisma.verificationToken.create({
      data: {
        userId,
        token,
        expiresAt,
      },
    });
  }

  async remove(token: string): Promise<VerificationToken> {
    return this.prisma.verificationToken.delete({
      where: { token },
    });
  }
}
