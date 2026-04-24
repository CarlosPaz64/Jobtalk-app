/* Contrato de lo que debe hacer el repositorio de mensajes */
import { Message } from '../entities/message.entity';

export interface IMessageRepository {
    getByChatId(chatId: string, limit?: number, offset?: number): Promise<Message[]>;
}