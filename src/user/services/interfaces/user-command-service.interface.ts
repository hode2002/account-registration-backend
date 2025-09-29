import { User } from "generated/prisma";
import { CreateUserDto } from "src/user/dto/create-user.dto";

export interface IUserCommandService {
  create(createUserDto: CreateUserDto): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User>;
  removeUser(id: string): Promise<User>;
}