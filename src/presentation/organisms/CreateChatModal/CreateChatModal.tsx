/* Organismo representativo de un modal para la creación de chats */
import React, { useState } from 'react';
import {
    Modal,
    View,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { AppText } from '../../atoms/Text';
import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';
import { Avatar } from '../../atoms/Avatar';
import { ChatType } from '../../../domain/entities/chat.entity';
import { User } from '../../../domain/entities/user.entity';

interface CreateChatModalProps {
    visible: boolean;
    onClose: () => void;
    onSubmit: (data: { name: string; type: ChatType; memberIds: string[] }) => void;
    users: User[];
    isLoading: boolean;
}

export const CreateChatModal = ({
    visible,
    onClose,
    onSubmit,
    users,
    isLoading,
}: CreateChatModalProps) => {
    const [name, setName] = useState('');
    const [type, setType] = useState<ChatType>(ChatType.PRIVATE);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const toggleUser = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    const handleSubmit = () => {
        if (!name.trim()) return;
        onSubmit({ name, type, memberIds: selectedIds });
    };

    const reset = () => {
        setName('');
        setType(ChatType.PRIVATE);
        setSelectedIds([]);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View className="flex-1 bg-black/50 justify-end">
                <View className="bg-white rounded-t-3xl px-6 pt-6 pb-10 max-h-4/5">
                    {/* Header */}
                    <View className="flex-row items-center justify-between mb-6">
                        <AppText variant="h3">Nuevo chat</AppText>
                        <TouchableOpacity onPress={reset}>
                            <AppText className="text-gray-400 text-xl">✕</AppText>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Nombre */}
                        <Input
                            label="Nombre del chat"
                            value={name}
                            onChangeText={setName}
                            placeholder="Ej: Equipo de ventas"
                            className="mb-4"
                        />

                        {/* Tipo */}
                        <AppText variant="label" className="mb-2">Tipo</AppText>
                        <View className="flex-row gap-3 mb-4">
                            <TouchableOpacity
                                onPress={() => setType(ChatType.PRIVATE)}
                                className={`flex-1 py-3 rounded-xl items-center border ${type === ChatType.PRIVATE ? 'bg-indigo-500 border-indigo-500' : 'bg-white border-gray-200'}`}
                            >
                                <AppText className={type === ChatType.PRIVATE ? 'text-white font-semibold' : 'text-gray-700'}>
                                    Privado
                                </AppText>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setType(ChatType.GLOBAL)}
                                className={`flex-1 py-3 rounded-xl items-center border ${type === ChatType.GLOBAL ? 'bg-indigo-500 border-indigo-500' : 'bg-white border-gray-200'}`}
                            >
                                <AppText className={type === ChatType.GLOBAL ? 'text-white font-semibold' : 'text-gray-700'}>
                                    Global
                                </AppText>
                            </TouchableOpacity>
                        </View>

                        {/* Miembros */}
                        <AppText variant="label" className="mb-2">
                            Miembros ({selectedIds.length} seleccionados)
                        </AppText>
                        {users.map((user) => {
                            const isSelected = selectedIds.includes(user.id);
                            // Extraemos el valor string de forma segura
                            const userName = typeof user.name === 'object'
                                ? (user.name as any).value ?? String(user.name)
                                : String(user.name ?? '');
                            const userEmail = typeof user.email === 'object'
                                ? (user.email as any).value ?? String(user.email)
                                : String(user.email ?? '');

                            return (
                                <TouchableOpacity
                                    key={user.id}
                                    onPress={() => toggleUser(user.id)}
                                    className={`flex-row items-center p-3 rounded-xl mb-2 border ${isSelected ? 'bg-indigo-50 border-indigo-300' : 'bg-white border-gray-100'}`}
                                >
                                    <Avatar name={userName} size="sm" />
                                    <View className="flex-1 ml-3">
                                        <AppText variant="label">{userName}</AppText>
                                        <AppText variant="caption">{userEmail}</AppText>
                                    </View>
                                    {isSelected && (
                                        <AppText className="text-indigo-500 font-bold">✓</AppText>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    <Button
                        label="Crear chat"
                        onPress={handleSubmit}
                        isLoading={isLoading}
                        className="mt-4 w-full"
                    />
                </View>
            </View>
        </Modal>
    );
};