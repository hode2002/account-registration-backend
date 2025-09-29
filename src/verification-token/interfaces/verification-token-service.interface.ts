import { VerificationToken } from "generated/prisma"

export interface IVerificationTokenService {
    create(userId: string, token: string, expiresAt: Date): Promise<VerificationToken>
    findByUserId(userId: string): Promise<VerificationToken | null>
    remove(id: string): Promise<VerificationToken>
    findByToken(token: string): Promise<VerificationToken>
}