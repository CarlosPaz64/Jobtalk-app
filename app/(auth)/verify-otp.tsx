import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Toast from 'react-native-toast-message';
import { AuthTemplate } from '../../src/presentation/templates/AuthTemplate';
import { AppText } from '../../src/presentation/atoms/Text';
import { useVerifyOtp } from '../../src/application/auth/useVerifyOtp';
import { useSendOtp } from '../../src/application/auth/useSendOtp';
import { FormField } from '../../src/presentation/molecules/FormField';
import { Button } from '../../src/presentation/atoms/Button';

export default function VerifyOtpScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ email: string }>();
    const email = params.email ?? '';
    const [code, setCode] = React.useState('');

    const { mutate: verifyOtp, isPending, error } = useVerifyOtp();
    const { mutate: resendOtp, isPending: isResending } = useSendOtp();

    const handleVerify = () => {
        if (!code || code.length !== 6) {
            Toast.show({
                type: 'error',
                text1: 'Código inválido',
                text2: 'El código debe tener 6 dígitos',
            });
            return;
        }

        verifyOtp(
            { email, code },
            {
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
            },
        );
    };

    const handleResend = () => {
        resendOtp(
            { email },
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
            <View className="flex-1 justify-center px-6 py-8">
                <View className="mb-8">
                    <AppText variant="h2">Verificar código</AppText>
                    <AppText variant="body" className="text-gray-500 mt-2">
                        Ingresa el código que enviamos a{' '}
                        <AppText variant="body" className="text-indigo-500 font-semibold">
                            {email}
                        </AppText>
                    </AppText>
                </View>

                <View className="gap-4">
                    <FormField
                        label="Código de verificación"
                        value={code}
                        onChangeText={setCode}
                        placeholder="000000"
                        keyboardType="numeric"
                        autoCapitalize="none"
                        hint="El código expira en 10 minutos"
                    />

                    {error && (
                        <AppText variant="caption" className="text-red-500 text-center">
                            {error.message}
                        </AppText>
                    )}

                    <Button
                        label="Verificar"
                        onPress={handleVerify}
                        isLoading={isPending}
                        className="mt-2 w-full"
                    />
                </View>

                <View className="items-center mt-6 gap-3">
                    <TouchableOpacity onPress={handleResend} disabled={isResending}>
                        <AppText variant="caption" className="text-indigo-500">
                            {isResending ? 'Reenviando...' : '¿No recibiste el código? Reenviar'}
                        </AppText>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.back()}>
                        <AppText variant="caption" className="text-gray-400">
                            ← Volver
                        </AppText>
                    </TouchableOpacity>
                </View>
            </View>
        </AuthTemplate>
    );
}