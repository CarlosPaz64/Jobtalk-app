/* Cliente Socket para realizar conexiones en tiempo real */
import { io, Socket } from 'socket.io-client';
import { CONFIG } from '../../../constants/config';
import { SecureStorage } from '../storage/secure.storage';
import { Message } from '../../domain/entities/message.entity';

// Tipo de eventos que el SocketClient puede manejar, con sus respectivos payloads
type SocketEventMap = {
    new_message: (message: Message) => void;
    // Evento para indicar que un usuario está escribiendo o ha dejado de escribir
    user_typing: (payload: { userId: string; isTyping: boolean }) => void;
    // Evento para indicar que un usuario se ha unido a un chat específico
    joined: (payload: { chatId: string }) => void;
    error: (error: { message: string }) => void;
};

class SocketClient {
    // Variable privada para almacenar la instancia del socket, inicialmente nula
    private socket: Socket | null = null;

    //Función asíncrona para establecer la conexión del socket, obteniendo el userId de almacenamiento seguro
    async connect(): Promise<void> {
        const userId = await SecureStorage.get('user_id');
        if (!userId) return;

        // Configuración de la conexión del socket, incluyendo autenticación y opciones de reconexión
        this.socket = io(`${CONFIG.SOCKET_URL}${CONFIG.SOCKET_NAMESPACE}`, {
            auth: { userId },
            // Usar solo WebSocket para evitar problemas con CORS y mejorar la compatibilidad en entornos móviles
            transports: ['websocket'],
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000,
        });

        this.socket.on('connect', () => {
            console.log('Socket conectado:', this.socket?.id);
        });

        this.socket.on('disconnect', (reason) => {
            console.log('Socket desconectado:', reason);
        });
    }

    disconnect(): void {
        this.socket?.disconnect();
        this.socket = null;
    }

    joinChat(chatId: string): void {
        this.socket?.emit('join_chat', { chatId });
    }

    leaveChat(chatId: string): void {
        this.socket?.emit('leave_chat', { chatId });
    }

    sendMessage(chatId: string, content: string, type = 'text'): void {
        this.socket?.emit('send_message', { chatId, content, type });
    }

    emitTyping(chatId: string, isTyping: boolean): void {
        this.socket?.emit('typing', { chatId, isTyping });
    }

    on<K extends keyof SocketEventMap>(
        event: K,
        callback: SocketEventMap[K],
    ): void {
        this.socket?.on(event as string, callback as (...args: unknown[]) => void);
    }

    off<K extends keyof SocketEventMap>(event: K): void {
        this.socket?.off(event as string);
    }

    isConnected(): boolean {
        return this.socket?.connected ?? false;
    }
}

export const socketClient = new SocketClient();