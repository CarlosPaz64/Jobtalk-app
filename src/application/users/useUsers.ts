/* Hook personalizado para obtener usuarios */
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../infrastructure/http/api.client';
import { User } from '../../domain/entities/user.entity';

export const useUsers = () => {
    return useQuery<User[], Error>({
        queryKey: ['users'],
        queryFn: async () => {
            const { data } = await apiClient.get('/users');
            return data.data;
        },
    });
};