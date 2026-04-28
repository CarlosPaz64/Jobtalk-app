import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { messageRepository } from '../../infrastructure/http/message.http';
import { socketClient } from '../../infrastructure/socket/socket.client';
import { Message } from '../../domain/entities/message.entity';

export const messagesQueryKey = (chatId: string) => ['messages', chatId] as const;

export const useMessages = (chatId: string) => {
    const queryClient = useQueryClient();

    const query = useQuery<Message[], Error>({
        queryKey: messagesQueryKey(chatId),
        queryFn: () => messageRepository.getByChatId(chatId),
        enabled: !!chatId,
    });

    useEffect(() => {
        if (!chatId) return;

        // Nos unimos al chat por WebSocket
        socketClient.joinChat(chatId);

        // Escuchamos mensajes nuevos en tiempo real
        socketClient.on('new_message', (message: Message) => {
            if (message.chatId !== chatId) return;

            // Añadimos el mensaje al cache de React Query sin refetch
            queryClient.setQueryData<Message[]>(
                messagesQueryKey(chatId),
                (prev) => [...(prev ?? []), message],
            );
        });

        return () => {
            socketClient.leaveChat(chatId);
            socketClient.off('new_message');
        };
    }, [chatId, queryClient]);

    return query;
};