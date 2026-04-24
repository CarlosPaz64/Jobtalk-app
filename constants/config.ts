/* Archivo de configuración inicial */
const DEV_API_URL = 'http://192.168.1.79:3000/api/v1'; // Cambia X por tu IP local
const DEV_SOCKET_URL = 'http://192.168.1.79:3000';

export const CONFIG = {
  API_URL: DEV_API_URL,
  SOCKET_URL: DEV_SOCKET_URL,
  SOCKET_NAMESPACE: '/chat',
  TOKEN_KEYS: {
    ACCESS: 'access_token',
    REFRESH: 'refresh_token',
  },
} as const;