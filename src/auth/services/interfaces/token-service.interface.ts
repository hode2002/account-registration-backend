
export interface ITokenService {
 getTokens(userId: string, email: string): Promise<{accessToken:string, refreshToken:string}>
}