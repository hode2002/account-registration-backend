
import { Injectable } from '@nestjs/common';
import { VerificationToken } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class VerificationTokenQueryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: string): Promise<VerificationToken | null> {
    return this.prisma.verificationToken.findUnique({
      where: { userId },
    });
  }

  async findByToken(token: string): Promise<VerificationToken | null> {
    return this.prisma.verificationToken.findUnique({
      where: { token },
    });
  }
}
