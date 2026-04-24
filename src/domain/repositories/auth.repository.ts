/* Contrato para el repositorio de autenticación */
import { User } from '../entities/user.entity';

export interface RegisterDto {
    email: string;
    name: string;
}

export interface SendOtpDto {
    email: string;
}

export interface VerifyOtpDto {
    email: string;
    code: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}

export interface IAuthRepository {
    register(dto: RegisterDto): Promise<User>;
    sendOtp(dto: SendOtpDto): Promise<{ message: string }>;
    verifyOtp(dto: VerifyOtpDto): Promise<AuthTokens>;
    refreshToken(): Promise<{ accessToken: string }>;
}