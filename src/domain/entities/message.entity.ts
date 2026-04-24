/* Entidad que representa a un mensaje en el sistema */
export enum MessageType {
    TEXT = 'text',
    IMAGE = 'image',
    VIDEO = 'video',
    FILE = 'file',
}

export interface Message {
    id: string;
    chatId: string;
    // El ID del usuario que envió el mensaje
    senderId: string;
    content: string;
    type: MessageType;
    fileUrl: string | null;
    // IDs de los usuarios que han leído el mensaje, para facilitar la gestión de mensajes leídos/no leídos
    readByIds: string[];
    isDeleted: boolean;
    createdAt: string;
    updatedAt: string;
}