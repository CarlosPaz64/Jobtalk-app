/* Método HTTP para realizar llamadas de autenticación */
import { apiClient } from './api.client';
import { IAuthRepository, RegisterDto, SendOtpDto, VerifyOtpDto, AuthTokens } from '../../domain/repositories/auth.repository';
import { User } from '../../domain/entities/user.entity';

export class AuthHttpRepository implements IAuthRepository {
    async register(dto: RegisterDto): Promise<User> {
        const { data } = await apiClient.post('/users', dto);
        return data.data;
    }

    async sendOtp(dto: SendOtpDto): Promise<{ message: string }> {
        const { data } = await apiClient.post('/auth/send-otp', dto);
        return data.data;
    }

    async verifyOtp(dto: VerifyOtpDto): Promise<AuthTokens> {
        const { data } = await apiClient.post('/auth/verify-otp', dto);
        return data.data;
    }

    async refreshToken(): Promise<{ accessToken: string }> {
        const { data } = await apiClient.post('/auth/refresh');
        return data.data;
    }
}

export const authRepository = new AuthHttpRepository();