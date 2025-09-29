import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt'

import { User } from 'generated/prisma';
import { IUserCommandService } from './interfaces';
import { UserCommandRepository } from '../repositories';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UserCommandService implements IUserCommandService {

  constructor(private readonly userCommandRepo: UserCommandRepository) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    return this.userCommandRepo.createUser({
      ...createUserDto,
      password: hashedPassword
    });
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    return this.userCommandRepo.updateUser(id, data);
  }

  async removeUser(id: string): Promise<User> {
    return this.userCommandRepo.deleteUser(id);
  }
}
