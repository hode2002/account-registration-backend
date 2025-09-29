import { User } from "generated/prisma"
import { LoginDto } from "src/auth/dto/login.dto"
import { RegisterDto } from "src/auth/dto/register.dto"

export interface IAuthService {
    validateUser(email: string, pass: string): Promise<User | null>
    register(registerDto: RegisterDto): Promise<User>
    login(loginDto: LoginDto): Promise<{user: User, tokens: {accessToken:string, refreshToken:string}}>
    verifyEmail(token: string): Promise<{success: boolean, message: string}>
}