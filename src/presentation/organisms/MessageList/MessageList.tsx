/* Organismo de lista de mensajes */
import React, { useRef, useEffect } from 'react';
import {
    FlatList,
    View,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { MessageBubble } from '../../molecules/MessageBubble';
import { TypingIndicator } from '../../molecules/TypingIndicator';
import { AppText } from '../../atoms/Text';
import { Message } from '../../../domain/entities/message.entity';
import { Input } from '../../atoms/Input';

interface MessageListProps {
    messages: Message[];
    isLoading: boolean;
    currentUserId: string;
    typingUsers: Record<string, boolean>;
    onSendMessage: (content: string) => void;
    onTyping: (isTyping: boolean) => void;
}

const EmptyState = () => (
    <View className="flex-1 items-center justify-center py-20">
        <AppText variant="body" className="text-gray-400 text-center">
            No hay mensajes aún.{'\n'}¡Sé el primero en escribir!
        </AppText>
    </View>
);

export const MessageList = ({
    messages,
    isLoading,
    currentUserId,
    typingUsers,
    onSendMessage,
    onTyping,
}: MessageListProps) => {
    const flatListRef = useRef<FlatList>(null);
    const [inputText, setInputText] = React.useState('');
    const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Auto scroll al último mensaje
    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                flatListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages.length]);

    const handleTextChange = (text: string) => {
        setInputText(text);

        onTyping(true);

        if (typingTimeout.current) clearTimeout(typingTimeout.current);
        typingTimeout.current = setTimeout(() => {
            onTyping(false);
        }, 1500);
    };

    const handleSend = () => {
        const trimmed = inputText.trim();
        if (!trimmed) return;

        onSendMessage(trimmed);
        setInputText('');
        onTyping(false);

        if (typingTimeout.current) clearTimeout(typingTimeout.current);
    };

    const typingUsersList = Object.entries(typingUsers)
        .filter(([id, isTyping]) => isTyping && id !== currentUserId)
        .map(([id]) => id);

    if (isLoading) {
        return (
            <View className="flex-1 items-center justify-center">
                <ActivityIndicator size="large" color="#6366f1" />
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <View className="flex-1">
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <MessageBubble
                            message={item}
                            isOwn={item.senderId === currentUserId}
                        />
                    )}
                    ListEmptyComponent={EmptyState}
                    contentContainerStyle={{ flexGrow: 1, paddingVertical: 8 }}
                />

                {typingUsersList.length > 0 && (
                    <TypingIndicator />
                )}

                {/* Input de mensaje */}
                <View className="flex-row items-end px-4 py-3 bg-white border-t border-gray-100">
                    <View className="flex-1 bg-gray-100 rounded-2xl px-4 py-2 mr-3 max-h-32">
                        <Input
                            value={inputText}
                            onChangeText={handleTextChange}
                            placeholder="Escribe un mensaje..."
                            placeholderTextColor="#9ca3af"
                            multiline
                            className="text-base text-gray-900 max-h-28"
                        />
                    </View>

                    <TouchableOpacity
                        onPress={handleSend}
                        disabled={!inputText.trim()}
                        className={`
              w-10 h-10 rounded-full items-center justify-center
              ${inputText.trim() ? 'bg-primary-500' : 'bg-gray-200'}
            `}
                    >
                        <AppText className="text-white font-bold">➤</AppText>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};