/* Hooks personalizado para gestionar los mensajes y su estado */
import { useQuery } from '@tanstack/react-query';
import { chatRepository } from '../../infrastructure/http/chat.http';
import { Chat } from '../../domain/entities/chat.entity';

// Clave de consulta para obtener los detalles de un chat específico
export const chatDetailQueryKey = (id: string) => ['chats', id] as const;

export const useChatDetail = (chatId: string) => {
    // Retorna la consulta para obtener los detalles del chat utilizando React Query
    return useQuery<Chat, Error>({
        // Clave de consulta única para este chat específico
        queryKey: chatDetailQueryKey(chatId),
        queryFn: () => chatRepository.getById(chatId),
        enabled: !!chatId,
    });
};