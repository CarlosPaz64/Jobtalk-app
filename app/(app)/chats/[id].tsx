import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChatTemplate } from '../../../src/presentation/templates/ChatTemplate';
import { MessageList } from '../../../src/presentation/organisms/MessageList';
import { useMessages } from '../../../src/application/messages/useMessages';
import { useChatDetail } from '../../../src/application/chats/useChatDetail';
import { useAuth } from '../../../src/presentation/providers/AuthProvider';
import { socketClient } from '../../../src/infrastructure/socket/socket.client';

export default function ChatDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { userId } = useAuth();
    const [typingUsers, setTypingUsers] = useState<Record<string, boolean>>({});

    const { data: chat } = useChatDetail(id);
    const { data: messages = [], isLoading } = useMessages(id);

    // Escuchamos el evento de typing
    React.useEffect(() => {
        socketClient.on('user_typing', ({ userId: typingId, isTyping }) => {
            setTypingUsers((prev) => ({ ...prev, [typingId]: isTyping }));
        });

        return () => {
            socketClient.off('user_typing');
        };
    }, []);

    const handleSendMessage = (content: string) => {
        socketClient.sendMessage(id, content);
    };

    const handleTyping = (isTyping: boolean) => {
        socketClient.emitTyping(id, isTyping);
    };

    return (
        <ChatTemplate
            title={chat?.name ?? 'Chat'}
            subtitle={`${chat?.memberIds.length ?? 0} miembros`}
            onBack={() => router.back()}
        >
            <MessageList
                messages={messages}
                isLoading={isLoading}
                currentUserId={userId ?? ''}
                typingUsers={typingUsers}
                onSendMessage={handleSendMessage}
                onTyping={handleTyping}
            />
        </ChatTemplate>
    );
}