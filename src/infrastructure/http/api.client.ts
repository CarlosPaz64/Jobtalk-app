/* Método HTTP para realizar llamadas a la API */
import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
// Se importa la configuración de la API desde un archivo de constantes
import { CONFIG } from '../../../constants/config';
// Se importa el almacenamiento seguro para manejar tokens de autenticación
import { SecureStorage } from '../storage/secure.storage';

const createApiClient = (): AxiosInstance => {
    const client = axios.create({
        baseURL: CONFIG.API_URL,
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000,
    });

    // Interceptor de request — añade el token automáticamente
    client.interceptors.request.use(
        async (config: InternalAxiosRequestConfig) => {
            const token = await SecureStorage.get(CONFIG.TOKEN_KEYS.ACCESS);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error),
    );

    // Interceptor de response — maneja token expirado
    client.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            if (error.response?.status === 401 && !originalRequest._retry) {
                originalRequest._retry = true;

                try {
                    const refreshToken = await SecureStorage.get(CONFIG.TOKEN_KEYS.REFRESH);
                    if (!refreshToken) throw new Error('No refresh token');

                    const { data } = await axios.post(
                        `${CONFIG.API_URL}/auth/refresh`,
                        {},
                        { headers: { Authorization: `Bearer ${refreshToken}` } },
                    );

                    const newAccessToken = data.data.accessToken;
                    await SecureStorage.set(CONFIG.TOKEN_KEYS.ACCESS, newAccessToken);

                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return client(originalRequest);
                } catch {
                    await SecureStorage.clear([
                        CONFIG.TOKEN_KEYS.ACCESS,
                        CONFIG.TOKEN_KEYS.REFRESH,
                    ]);
                    // El AuthProvider detectará que no hay token y redirigirá al login
                }
            }

            return Promise.reject(error);
        },
    );

    return client;
};

export const apiClient = createApiClient();