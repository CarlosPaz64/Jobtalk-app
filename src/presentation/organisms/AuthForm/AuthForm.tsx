/* Organismo de formulario de autenticación */
import React, { useState } from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { FormField } from '../../molecules/FormField';
import { Button } from '../../atoms/Button';
import { AppText } from '../../atoms/Text';

type AuthFormStep = 'register' | 'send-otp' | 'verify-otp';

interface AuthFormProps {
    step: AuthFormStep;
    isLoading: boolean;
    error?: string | null;
    onRegister?: (data: { email: string; name: string }) => void;
    onSendOtp?: (data: { email: string }) => void;
    onVerifyOtp?: (data: { email: string; code: string }) => void;
}

export const AuthForm = ({
    step,
    isLoading,
    error,
    onRegister,
    onSendOtp,
    onVerifyOtp,
}: AuthFormProps) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');

    const handleSubmit = () => {
        if (step === 'register' && onRegister) {
            onRegister({ email, name });
        } else if (step === 'send-otp' && onSendOtp) {
            onSendOtp({ email });
        } else if (step === 'verify-otp' && onVerifyOtp) {
            onVerifyOtp({ email, code });
        }
    };

    const stepConfig = {
        register: {
            title: 'Crear cuenta',
            subtitle: 'Ingresa tus datos para comenzar',
            buttonLabel: 'Continuar',
        },
        'send-otp': {
            title: 'Iniciar sesión',
            subtitle: 'Te enviaremos un código a tu correo',
            buttonLabel: 'Enviar código',
        },
        'verify-otp': {
            title: 'Verificar código',
            subtitle: `Ingresa el código que enviamos a ${email}`,
            buttonLabel: 'Verificar',
        },
    };

    const config = stepConfig[step];

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps="handled"
            >
                <View className="flex-1 justify-center px-6 py-8">
                    <View className="mb-8">
                        <AppText variant="h2" className="text-gray-900">
                            {config.title}
                        </AppText>
                        <AppText variant="body" className="text-gray-500 mt-2">
                            {config.subtitle}
                        </AppText>
                    </View>

                    <View className="gap-4">
                        {step === 'register' && (
                            <FormField
                                label="Nombre completo"
                                value={name}
                                onChangeText={setName}
                                placeholder="Juan Pérez"
                                autoCapitalize="words"
                            />
                        )}

                        {(step === 'register' || step === 'send-otp') && (
                            <FormField
                                label="Correo electrónico"
                                value={email}
                                onChangeText={setEmail}
                                placeholder="correo@empresa.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        )}

                        {step === 'verify-otp' && (
                            <FormField
                                label="Código de verificación"
                                value={code}
                                onChangeText={setCode}
                                placeholder="000000"
                                keyboardType="numeric"
                                autoCapitalize="none"
                                hint="El código expira en 10 minutos"
                            />
                        )}

                        {error && (
                            <AppText variant="caption" className="text-red-500 text-center">
                                {error}
                            </AppText>
                        )}

                        <Button
                            label={config.buttonLabel}
                            onPress={handleSubmit}
                            isLoading={isLoading}
                            className="mt-2 w-full"
                        />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};