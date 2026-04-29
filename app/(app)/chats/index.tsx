import React, { useState } from 'react';
import { View, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';
import { ChatList } from '../../../src/presentation/organisms/ChatList';
import { CreateChatModal } from '../../../src/presentation/organisms/CreateChatModal';
import { AppText } from '../../../src/presentation/atoms/Text';
import { useChats } from '../../../src/application/chats/useChats';
import { useCreateChat } from '../../../src/application/chats/useCreateChat';
import { useUsers } from '../../../src/application/users/useUsers';
import { useAuth } from '../../../src/presentation/providers/AuthProvider';
import { Chat, ChatType } from '../../../src/domain/entities/chat.entity';

export default function ChatsScreen() {
    const router = useRouter();
    const { logout, isAdmin } = useAuth();
    const [modalVisible, setModalVisible] = useState(false);

    const { data: chats = [], isLoading, refetch, isRefetching } = useChats();
    const { data: users = [] } = useUsers();
    const { mutate: createChat, isPending } = useCreateChat();

    const handleChatPress = (chat: Chat) => {
        router.push(`/(app)/chats/${chat.id}`);
    };

    const handleCreateChat = (data: { name: string; type: ChatType; memberIds: string[] }) => {
        createChat(data, {
            onSuccess: () => {
                setModalVisible(false);
                Toast.show({ type: 'success', text1: 'Chat creado exitosamente' });
            },
            onError: (err) => {
                Toast.show({ type: 'error', text1: 'Error', text2: err.message });
            },
        });
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
                <AppText variant="h3" className="text-gray-900">Chats</AppText>
                <View className="flex-row gap-3">
                    {isAdmin && (
                        <TouchableOpacity
                            onPress={() => setModalVisible(true)}
                            className="p-2"
                        >
                            <AppText className="text-2xl">＋</AppText>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={() => router.push('/(app)/profile')} className="p-2">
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

            <CreateChatModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                onSubmit={handleCreateChat}
                users={users}
                isLoading={isPending}
            />
        </SafeAreaView>
    );
}