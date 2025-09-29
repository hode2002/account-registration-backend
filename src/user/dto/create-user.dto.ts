import { IsEmail, IsNotEmpty, IsOptional, IsString, IsStrongPassword } from "class-validator"

export class CreateUserDto {
    @IsEmail()
    @IsNotEmpty()
    email:string

    @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  }, {
    message: 'Password must be at least 8 chars long, include uppercase, lowercase, number and special character',
  })
  password: string;


    @IsString()
    @IsOptional()
    name?:string
}
