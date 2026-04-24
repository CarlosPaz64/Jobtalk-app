/* Entidad que representa a un usuario en el sistema */
// Definición de la entidad User
export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
}

// Interfaz raíz para el usuario
export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    isVerified: boolean;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}