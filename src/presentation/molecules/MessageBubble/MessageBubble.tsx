/* Molécula de burbuja de mensaje */
import React from 'react';
import { View, Image, TouchableOpacity, Linking } from 'react-native';
import { AppText } from '../../atoms/Text';
import { Message, MessageType } from '../../../domain/entities/message.entity';

interface MessageBubbleProps {
    message: Message;
    isOwn: boolean;
    senderName?: string;
}

const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const MessageBubble = ({
    message,
    isOwn,
    senderName,
}: MessageBubbleProps) => {
    if (message.isDeleted) {
        return (
            <View
                className={`my-1 mx-4 ${isOwn ? 'items-end' : 'items-start'}`}
            >
                <View className="bg-gray-100 rounded-2xl px-4 py-2">
                    <AppText variant="caption" className="text-gray-400 italic">
                        Mensaje eliminado
                    </AppText>
                </View>
            </View>
        );
    }

    return (
        <View
            className={`my-1 mx-4 ${isOwn ? 'items-end' : 'items-start'}`}
        >
            {!isOwn && senderName && (
                <AppText variant="caption" className="text-primary-500 mb-1 ml-2">
                    {senderName}
                </AppText>
            )}

            <View
                className={`
          max-w-xs rounded-2xl px-4 py-2
          ${isOwn
                        ? 'bg-primary-500 rounded-tr-sm'
                        : 'bg-white rounded-tl-sm shadow-sm border border-gray-100'
                    }
        `}
            >
                {message.type === MessageType.TEXT && (
                    <AppText
                        variant="body"
                        className={isOwn ? 'text-white' : 'text-gray-900'}
                    >
                        {message.content}
                    </AppText>
                )}

                {message.type === MessageType.IMAGE && message.fileUrl && (
                    <Image
                        source={{ uri: message.fileUrl }}
                        className="w-48 h-48 rounded-xl"
                        resizeMode="cover"
                    />
                )}

                {(message.type === MessageType.FILE ||
                    message.type === MessageType.VIDEO) &&
                    message.fileUrl && (
                        <TouchableOpacity onPress={() => Linking.openURL(message.fileUrl!)}>
                            <AppText
                                variant="body"
                                className={`underline ${isOwn ? 'text-white' : 'text-primary-500'}`}
                            >
                                📎 {message.content}
                            </AppText>
                        </TouchableOpacity>
                    )}

                <View className="flex-row items-center justify-end mt-1 gap-1">
                    <AppText
                        variant="caption"
                        className={isOwn ? 'text-primary-200' : 'text-gray-400'}
                    >
                        {formatTime(message.createdAt)}
                    </AppText>
                </View>
            </View>
        </View>
    );
};