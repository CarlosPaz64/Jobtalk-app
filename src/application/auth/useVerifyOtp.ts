import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../../presentation/providers/AuthProvider';
import { authRepository } from '../../infrastructure/http/auth.http';
import { VerifyOtpDto, AuthTokens } from '../../domain/repositories/auth.repository';
import { SecureStorage } from '../../infrastructure/storage/secure.storage';
import { CONFIG } from '../../../constants/config';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  sub: string;
  role: string;
}

export const useVerifyOtp = () => {
  const { login } = useAuth();

  return useMutation<AuthTokens, Error, VerifyOtpDto>({
    mutationFn: (dto) => authRepository.verifyOtp(dto),
    onSuccess: async (tokens) => {
      await SecureStorage.set(CONFIG.TOKEN_KEYS.ACCESS, tokens.accessToken);
      await SecureStorage.set(CONFIG.TOKEN_KEYS.REFRESH, tokens.refreshToken);

      // Decodificamos el JWT para obtener userId y role sin llamada extra
      const payload = jwtDecode<JwtPayload>(tokens.accessToken);
      await SecureStorage.set('user_id', payload.sub);
      await SecureStorage.set('user_role', payload.role);

      await login(payload.role);
    },
  });
};