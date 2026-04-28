/* Hook personalizado que fungue como el mediador para el envío del código de verificación por correo */
import { useMutation } from '@tanstack/react-query';
import { authRepository } from '../../infrastructure/http/auth.http';
import { SendOtpDto } from '../../domain/repositories/auth.repository';

export const useSendOtp = () => {
    return useMutation<{ message: string }, Error, SendOtpDto>({
        mutationFn: (dto) => authRepository.sendOtp(dto),
    });
};