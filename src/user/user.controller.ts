
import { Controller, Get, Post, Body, Param, Delete, Put, Inject } from '@nestjs/common';

import { CreateUserDto } from './dto/create-user.dto';

import { USER_TOKENS } from './constants';
import type{ IUserCommandService, IUserQueryService } from './services/interfaces';

@Controller('users')
export class UserController {
  constructor(
    @Inject(USER_TOKENS.SERVICES.QUERY_SERVICE) 
  private readonly userQueryService: IUserQueryService,
  @Inject(USER_TOKENS.SERVICES.COMMAND_SERVICE) 
  private readonly userCommandService: IUserCommandService,
) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userCommandService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.userQueryService.getAllUsers();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userQueryService.getUserById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.userCommandService.updateUser(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userCommandService.removeUser(id);
  }
}
