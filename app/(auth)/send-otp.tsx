/* Página para el envío del código de verificación */
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { AuthTemplate } from '../../src/presentation/templates/AuthTemplate';
import { AuthForm } from '../../src/presentation/organisms/AuthForm';
import { AppText } from '../../src/presentation/atoms/Text';
import { useSendOtp } from '../../src/application/auth/useSendOtp';

export default function SendOtpScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ email?: string }>();
    const { mutate: sendOtp, isPending, error } = useSendOtp();

    const handleSendOtp = (data: { email: string }) => {
        sendOtp(data, {
            onSuccess: () => {
                Toast.show({
                    type: 'success',
                    text1: 'Código enviado',
                    text2: 'Revisa tu correo electrónico',
                });
                router.push({
                    pathname: '/(auth)/verify-otp',
                    params: { email: data.email },
                });
            },
            onError: (err) => {
                Toast.show({
                    type: 'error',
                    text1: 'Error al enviar código',
                    text2: err.message,
                });
            },
        });
    };

    return (
        <AuthTemplate>
            <AuthForm
                step="send-otp"
                isLoading={isPending}
                error={error?.message}
                onSendOtp={handleSendOtp}
            />

            <View className="items-center pb-8">
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                    <AppText variant="caption" className="text-gray-500">
                        ¿No tienes cuenta?{' '}
                        <AppText variant="caption" className="text-primary-500 font-semibold">
                            Regístrate
                        </AppText>
                    </AppText>
                </TouchableOpacity>
            </View>
        </AuthTemplate>
    );
}