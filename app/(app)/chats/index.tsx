import React from 'react';
import { View, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { ChatList } from '../../../src/presentation/organisms/ChatList';
import { AppText } from '../../../src/presentation/atoms/Text';
import { useChats } from '../../../src/application/chats/useChats';
import { useAuth } from '../../../src/presentation/providers/AuthProvider';
import { Chat } from '../../../src/domain/entities/chat.entity';

export default function ChatsScreen() {
    const router = useRouter();
    const { logout } = useAuth();
    const { data: chats = [], isLoading, refetch, isRefetching } = useChats();

    const handleChatPress = (chat: Chat) => {
        router.push(`/(app)/chats/${chat.id}`);
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
                <AppText variant="h3" className="text-gray-900">
                    Chats
                </AppText>
                <View className="flex-row gap-3">
                    <TouchableOpacity
                        onPress={() => router.push('/(app)/profile')}
                        className="p-2"
                    >
                        <AppText className="text-xl">👤</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={logout} className="p-2">
                        <AppText className="text-xl">⎋</AppText>
                    </TouchableOpacity>
                </View>
            </View>

            <ChatList
                chats={chats}
                isLoading={isLoading}
                isRefreshing={isRefetching}
                onRefresh={refetch}
                onChatPress={handleChatPress}
            />
        </SafeAreaView>
    );
}