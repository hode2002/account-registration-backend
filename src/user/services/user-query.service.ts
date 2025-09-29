import { Injectable } from '@nestjs/common';

import { User } from 'generated/prisma';
import { IUserQueryService } from './interfaces';
import { UserQueryRepository } from '../repositories';

@Injectable()
export class UserQueryService implements IUserQueryService {
  constructor(private readonly userQueryRepo: UserQueryRepository) {}

  async getAllUsers(): Promise<User[]> {
    return this.userQueryRepo.findAll();
  }

  async getUserById(id: string): Promise<User | null> {
    return this.userQueryRepo.findById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userQueryRepo.findByEmail(email);
  }
}
