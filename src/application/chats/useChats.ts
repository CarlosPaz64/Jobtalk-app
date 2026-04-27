/* Hook personalizado para gestionar chats */
// Aquí se llama a useQuery de la biblioteca tanstack react-query para obtener la lista de chats desde el repositorio de chat. Este hook se encarga de manejar la lógica de obtención de datos, incluyendo el almacenamiento en caché y la gestión de errores, lo que facilita su uso en los componentes que necesitan mostrar la lista de chats.
import { useQuery } from '@tanstack/react-query';
import { chatRepository } from '../../infrastructure/http/chat.http';
import { Chat } from '../../domain/entities/chat.entity';

// Constante para la clave de consulta de chats, utilizada para identificar esta consulta específica en la caché de react-query. Esto permite que los datos de los chats se almacenen y se actualicen correctamente en la caché, mejorando el rendimiento y la experiencia del usuario al evitar solicitudes innecesarias al backend.
export const CHATS_QUERY_KEY = ['chats'] as const;

export const useChats = () => {
    // Retorna el resultado de la consulta de chats utilizando useQuery. La función queryFn se encarga de llamar al método getAll del repositorio de chat para obtener la lista de chats desde el backend. El parámetro staleTime se establece en 30 segundos, lo que significa que los datos de los chats se considerarán frescos durante ese tiempo y no se volverán a solicitar al backend a menos que sea necesario, mejorando así el rendimiento y la eficiencia de la aplicación.
    return useQuery<Chat[], Error>({
        queryKey: CHATS_QUERY_KEY,
        // Función que se ejecuta para obtener los datos de los chats desde el repositorio. Esta función se llama automáticamente por react-query cuando se monta el componente o cuando se invalidan los datos en la caché, asegurando que siempre se muestre la información más actualizada de los chats.|
        queryFn: () => chatRepository.getAll(),
        staleTime: 1000 * 30, // 30 segundos
    });
};