/* Hooks personalizado para la creación de un chat */
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatRepository } from '../../infrastructure/http/chat.http';
import { CHATS_QUERY_KEY } from './useChats';
import { Chat, ChatType } from '../../domain/entities/chat.entity';

interface CreateChatInput {
    name: string;
    type: ChatType;
    memberIds: string[];
}

export const useCreateChat = () => {
    const queryClient = useQueryClient();

    return useMutation<Chat, Error, CreateChatInput>({
        mutationFn: (dto) => chatRepository.create(dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CHATS_QUERY_KEY });
        },
    });
};