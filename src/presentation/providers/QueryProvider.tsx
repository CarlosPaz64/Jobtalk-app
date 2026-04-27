/* Proveedor de consultas para gestionar el estado de las consultas de React Query */
import React from 'react';
// Estas importaciones son necesarias para configurar el cliente de consultas de React Query y proporcionar el contexto a los componentes hijos.
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
    // Configuración de opciones por defecto para las consultas y mutaciones. Las consultas se reintentarán hasta 2 veces en caso de error y se considerarán frescas durante 1 minuto. Las mutaciones no se reintentarán en caso de error.
    defaultOptions: {
        queries: {
            retry: 2,
            // El tiempo que una consulta se considera fresca antes de volver a ser marcada como obsoleta. En este caso, se establece en 1 minuto (1000 ms * 60 s). Esto significa que durante ese tiempo, los datos de la consulta se considerarán frescos y no se volverán a cargar automáticamente, a menos que se indique lo contrario.
            staleTime: 1000 * 60, // 1 minuto por defecto
        },
        // Definición de opciones por defecto para las mutaciones. En este caso, se establece que no se reintentarán en caso de error, lo que significa que si una mutación falla, no se intentará nuevamente automáticamente.
        mutations: {
            retry: 0,
        },
    },
});

// Constante de proveedor de consultas que envuelve la aplicación y proporciona el contexto de React Query a los componentes hijos. Esto permite que cualquier componente dentro de este proveedor pueda utilizar las funcionalidades de React Query para gestionar el estado de las consultas y mutaciones de manera eficiente.
export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};