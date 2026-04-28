import React from 'react';
import { View, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText } from '../../src/presentation/atoms/Text';
import { Avatar } from '../../src/presentation/atoms/Avatar';
import { Button } from '../../src/presentation/atoms/Button';
import { useAuth } from '../../src/presentation/providers/AuthProvider';

export default function ProfileScreen() {
    const router = useRouter();
    const { logout, userId } = useAuth();

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/send-otp');
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Header */}
            <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-100">
                <TouchableOpacity onPress={() => router.back()} className="mr-3 p-1">
                    <AppText className="text-primary-500 text-xl">←</AppText>
                </TouchableOpacity>
                <AppText variant="h3">Perfil</AppText>
            </View>

            {/* Contenido */}
            <View className="flex-1 px-6 py-8">
                <View className="items-center mb-8">
                    <Avatar name="Usuario" size="xl" />
                    <AppText variant="h3" className="mt-4 text-gray-900">
                        Mi perfil
                    </AppText>
                    <AppText variant="caption" className="text-gray-400 mt-1">
                        ID: {userId ?? '—'}
                    </AppText>
                </View>

                <View className="gap-4">
                    <Button
                        label="Cerrar sesión"
                        variant="danger"
                        onPress={handleLogout}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}