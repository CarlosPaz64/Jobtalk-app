/* Contrato de lo que debe hacer el repositorio de chats */
import { Chat } from '../entities/chat.entity';

export interface IChatRepository {
    getAll(): Promise<Chat[]>;
    getById(id: string): Promise<Chat>;
    create(dto: { name: string; type: string; memberIds: string[] }): Promise<Chat>;
    addMember(chatId: string, userId: string): Promise<Chat>;
    removeMember(chatId: string, userId: string): Promise<void>;
}