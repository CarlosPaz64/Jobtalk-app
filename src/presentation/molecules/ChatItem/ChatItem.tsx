import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Avatar } from '../../atoms/Avatar';
import { AppText } from '../../atoms/Text';
import { Chat, ChatType } from '../../../domain/entities/chat.entity';

interface ChatItemProps {
    chat: Chat;
    lastMessage?: string;
    unreadCount?: number;
    onPress: () => void;
}

export const ChatItem = ({
    chat,
    lastMessage,
    unreadCount = 0,
    onPress,
}: ChatItemProps) => {
    return (
        <TouchableOpacity
            className="flex-row items-center px-4 py-3 bg-white active:bg-gray-50"
            onPress={onPress}
        >
            <Avatar
                name={chat.name}
                size="md"
            />

            <View className="flex-1 ml-3">
                <View className="flex-row items-center justify-between">
                    <AppText variant="label" className="text-gray-900 flex-1">
                        {chat.name}
                    </AppText>
                    {chat.type === ChatType.GLOBAL && (
                        <AppText variant="caption" className="text-primary-400 ml-2">
                            Global
                        </AppText>
                    )}
                </View>

                {lastMessage && (
                    <AppText
                        variant="caption"
                        className="text-gray-500 mt-0.5"
                        numberOfLines={1}
                    >
                        {lastMessage}
                    </AppText>
                )}
            </View>

            {unreadCount > 0 && (
                <View className="bg-primary-500 rounded-full min-w-5 h-5 items-center justify-center ml-2 px-1">
                    <AppText variant="caption" className="text-white text-xs font-bold">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </AppText>
                </View>
            )}
        </TouchableOpacity>
    );
};