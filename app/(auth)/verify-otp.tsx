/* Página para la verificación del código */
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { AuthTemplate } from '../../src/presentation/templates/AuthTemplate';
import { AuthForm } from '../../src/presentation/organisms/AuthForm';
import { AppText } from '../../src/presentation/atoms/Text';
import { useVerifyOtp } from '../../src/application/auth/useVerifyOtp';
import { useSendOtp } from '../../src/application/auth/useSendOtp';

export default function VerifyOtpScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ email: string }>();
    const { mutate: verifyOtp, isPending, error } = useVerifyOtp();
    const { mutate: resendOtp, isPending: isResending } = useSendOtp();

    const handleVerify = (data: { email: string; code: string }) => {
        verifyOtp(data, {
            onSuccess: () => {
                router.replace('/(app)/chats');
            },
            onError: (err) => {
                Toast.show({
                    type: 'error',
                    text1: 'Código inválido',
                    text2: err.message,
                });
            },
        });
    };

    const handleResend = () => {
        if (!params.email) return;
        resendOtp(
            { email: params.email },
            {
                onSuccess: () => {
                    Toast.show({
                        type: 'success',
                        text1: 'Código reenviado',
                        text2: 'Revisa tu correo electrónico',
                    });
                },
            },
        );
    };

    return (
        <AuthTemplate>
            <AuthForm
                step="verify-otp"
                isLoading={isPending}
                error={error?.message}
                onVerifyOtp={handleVerify}
            />

            <View className="items-center pb-8 gap-3">
                <TouchableOpacity onPress={handleResend} disabled={isResending}>
                    <AppText variant="caption" className="text-primary-500">
                        {isResending ? 'Reenviando...' : '¿No recibiste el código? Reenviar'}
                    </AppText>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.back()}>
                    <AppText variant="caption" className="text-gray-400">
                        ← Volver
                    </AppText>
                </TouchableOpacity>
            </View>
        </AuthTemplate>
    );
}