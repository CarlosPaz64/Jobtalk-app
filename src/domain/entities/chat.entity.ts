/* Entidad que representa a un chat en el sistema */
export enum ChatType {
    PRIVATE = 'private',
    GLOBAL = 'global',
}

export interface Chat {
    id: string;
    name: string;
    type: ChatType;
    createdById: string;
    // Aquí se asume que un chat puede tener múltiples miembros, por lo que se utiliza un array de IDs de usuarios
    memberIds: string[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}