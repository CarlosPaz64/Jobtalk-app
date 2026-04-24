/* Método HTTP para realizar llamadas de mensaje */
import { apiClient } from './api.client';
import { IMessageRepository } from '../../domain/repositories/message.repository';
import { Message } from '../../domain/entities/message.entity';

export class MessageHttpRepository implements IMessageRepository {
    async getByChatId(
        chatId: string,
        // Valores predeterminados para paginación
        limit = 50,
        // Valor predeterminado para el desplazamiento (offset) en la paginación
        offset = 0,
    ): Promise<Message[]> {
        const { data } = await apiClient.get(`/messages/${chatId}`, {
            params: { limit, offset },
        });
        return data.data;
    }
}

export const messageRepository = new MessageHttpRepository();