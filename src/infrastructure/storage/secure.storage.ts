/* Método de almacenamiento seguro */
// Importamos todo el módulo de expo-secure-store y lo asignamos a la variable SecureStore
import * as SecureStore from 'expo-secure-store';
// Se llama a Platform de react-native para detectar si estamos en web o en móvil
import { Platform } from 'react-native';

// En web SecureStore no está disponible, usamos localStorage como fallback
const webStorage = {
    async getItemAsync(key: string): Promise<string | null> {
        return localStorage.getItem(key);
    },
    async setItemAsync(key: string, value: string): Promise<void> {
        localStorage.setItem(key, value);
    },
    async deleteItemAsync(key: string): Promise<void> {
        localStorage.removeItem(key);
    },
};

// Validación para usar SecureStore en móvil y webStorage en web
const storage = Platform.OS === 'web' ? webStorage : SecureStore;

export const SecureStorage = {
    async get(key: string): Promise<string | null> {
        return storage.getItemAsync(key);
    },

    async set(key: string, value: string): Promise<void> {
        await storage.setItemAsync(key, value);
    },

    async delete(key: string): Promise<void> {
        await storage.deleteItemAsync(key);
    },

    async clear(keys: string[]): Promise<void> {
        await Promise.all(keys.map((key) => storage.deleteItemAsync(key)));
    },
};