/* Método HTTP para realizar llamadas de chat */
import { apiClient } from './api.client';
import { IChatRepository } from '../../domain/repositories/chat.repository';
import { Chat } from '../../domain/entities/chat.entity';

export class ChatHttpRepository implements IChatRepository {
    async getAll(): Promise<Chat[]> {
        const { data } = await apiClient.get('/chats');
        return data.data;
    }

    async getById(id: string): Promise<Chat> {
        const { data } = await apiClient.get(`/chats/${id}`);
        return data.data;
    }

    async create(dto: { name: string; type: string; memberIds: string[] }): Promise<Chat> {
        const { data } = await apiClient.post('/chats', dto);
        console.log('Create chat response:', JSON.stringify(data, null, 2));
        return data.data;
    }

    async addMember(chatId: string, userId: string): Promise<Chat> {
        const { data } = await apiClient.post(`/chats/${chatId}/members`, { userId });
        return data.data;
    }

    async removeMember(chatId: string, userId: string): Promise<void> {
        await apiClient.delete(`/chats/${chatId}/members/${userId}`);
    }
}

export const chatRepository = new ChatHttpRepository();