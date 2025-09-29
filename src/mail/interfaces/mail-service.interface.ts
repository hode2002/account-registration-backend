export interface IMailService {
    sendUserActivationEmail(email: string, token: string): Promise<void>
}