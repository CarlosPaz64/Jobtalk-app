/* Organismo de lista de chats */
import React from 'react';
import {
    FlatList,
    View,
    RefreshControl,
    ActivityIndicator,
} from 'react-native';
import { ChatItem } from '../../molecules/ChatItem';
import { AppText } from '../../atoms/Text';
import { Chat } from '../../../domain/entities/chat.entity';


interface ChatListProps {
    chats: Chat[];
    isLoading: boolean;
    isRefreshing: boolean;
    onRefresh: () => void;
    onChatPress: (chat: Chat) => void;
    lastMessages?: Record<string, string>;
}

const Separator = () => (
    <View className="h-px bg-gray-100 ml-20" />
);

const EmptyState = () => (
    <View className="flex-1 items-center justify-center py-20">
        <AppText variant="h3" className="text-gray-400 text-center">
            💬
        </AppText>
        <AppText variant="body" className="text-gray-400 text-center mt-2">
            No tienes chats aún
        </AppText>
        <AppText variant="caption" className="text-gray-300 text-center mt-1">
            Un administrador te agregará a uno pronto
        </AppText>
    </View>
);

export const ChatList = ({
    chats,
    isLoading,
    isRefreshing,
    onRefresh,
    onChatPress,
    lastMessages = {},
}: ChatListProps) => {
    if (isLoading) {
        return (
            <View className="flex-1 items-center justify-center">
                <ActivityIndicator size="large" color="#6366f1" />
            </View>
        );
    }

    return (
        <FlatList
            data={chats}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <ChatItem
                    chat={item}
                    lastMessage={lastMessages[item.id]}
                    onPress={() => onChatPress(item)}
                />
            )}
            ItemSeparatorComponent={Separator}
            ListEmptyComponent={EmptyState}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    tintColor="#6366f1"
                />
            }
            contentContainerStyle={{ flexGrow: 1 }}
        />
    );
};