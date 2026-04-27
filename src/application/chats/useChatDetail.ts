/* Hook personalizado para obtener los detalles de un chat */
import { useQuery } from '@tanstack/react-query';
import { chatRepository } from '../../infrastructure/http/chat.http';
import { Chat } from '../../domain/entities/chat.entity';

// Constante para generar la clave de consulta específica para los detalles de un chat, utilizando el ID del chat. Esto permite que los datos de cada chat se almacenen y se actualicen correctamente en la caché de react-query, mejorando el rendimiento y la experiencia del usuario al evitar solicitudes innecesarias al backend.
export const chatDetailQueryKey = (id: string) => ['chats', id] as const;

export const useChatDetail = (chatId: string) => {
    // Retorna el resultado de la consulta de detalles del chat utilizando useQuery. La función queryFn se encarga de llamar al método getById del repositorio de chat para obtener los detalles del chat específico desde el backend. El parámetro enabled se establece en true solo si chatId tiene un valor, lo que evita que la consulta se ejecute si no se proporciona un ID de chat válido, mejorando así la eficiencia y evitando errores innecesarios.
    return useQuery<Chat, Error>({
        queryKey: chatDetailQueryKey(chatId),
        // Función que se ejecuta para obtener los detalles del chat desde el repositorio. Esta función se llama automáticamente por react-query cuando se monta el componente o cuando se invalidan los datos en la caché, asegurando que siempre se muestre la información más actualizada del chat específico.
        queryFn: () => chatRepository.getById(chatId),
        // El uso de ''!!'' convierte el valor de chatId en un booleano, asegurando que la consulta solo se ejecute si chatId tiene un valor válido (no es una cadena vacía o undefined). Esto es importante para evitar errores al intentar obtener detalles de un chat sin un ID válido.
        enabled: !!chatId,
    });
};