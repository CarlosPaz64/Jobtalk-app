/* Página inicial de la app */
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../src/presentation/providers/AuthProvider';

export default function Index() {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        if (isAuthenticated) {
            router.replace('/(app)/chats');
        } else {
            router.replace('/(auth)/send-otp');
        }
    }, [isAuthenticated, isLoading]);

    return (
        <View className="flex-1 items-center justify-center bg-background">
            <ActivityIndicator size="large" color="#6366f1" />
        </View>
    );
}