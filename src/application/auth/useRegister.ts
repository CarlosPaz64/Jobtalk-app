/* Hook para el registro de usuarios */
// Hook de tanstack react-query para manejar el registro de usuarios a través del repositorio de autenticación. Este hook se encarga de enviar los datos de registro al backend y manejar la respuesta, incluyendo cualquier error que pueda ocurrir durante el proceso de registro.
import { useMutation } from '@tanstack/react-query';
import { authRepository } from '../../infrastructure/http/auth.http';
import { RegisterDto } from '../../domain/repositories/auth.repository';
import { User } from '../../domain/entities/user.entity';

export const useRegister = () => {
    return useMutation<User, Error, RegisterDto>({
        mutationFn: (dto) => authRepository.register(dto),
    });
};