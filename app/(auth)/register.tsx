/* Registro de usuario */
import React from 'react';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';
import { AuthTemplate } from '../../src/presentation/templates/AuthTemplate';
import { AuthForm } from '../../src/presentation/organisms/AuthForm';
import { useRegister } from '../../src/application/auth/useRegister';

export default function RegisterScreen() {
    const router = useRouter();
    const { mutate: register, isPending, error } = useRegister();

    const handleRegister = (data: { email: string; name: string }) => {
        register(data, {
            onSuccess: (user) => {
                Toast.show({
                    type: 'success',
                    text1: '¡Cuenta creada!',
                    text2: 'Ahora inicia sesión con tu correo',
                });
                router.push({
                    pathname: '/(auth)/send-otp',
                    params: { email: user.email },
                });
            },
            onError: (err) => {
                Toast.show({
                    type: 'error',
                    text1: 'Error al crear cuenta',
                    text2: err.message,
                });
            },
        });
    };

    return (
        <AuthTemplate>
            <AuthForm
                step="register"
                isLoading={isPending}
                error={error?.message}
                onRegister={handleRegister}
            />
        </AuthTemplate>
    );
}