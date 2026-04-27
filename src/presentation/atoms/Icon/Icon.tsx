/* Átomo de ícono */
import React from 'react';
import { View } from 'react-native';

// Usamos texto unicode como íconos simples sin librerías externas
// En una versión futura se puede reemplazar por @expo/vector-icons
// Por el momento, esto mantiene la simplicidad y evita dependencias adicionales
type IconName =
    | 'send'
    | 'attach'
    | 'back'
    | 'menu'
    | 'close'
    | 'check'
    | 'check-double'
    | 'logout'
    | 'profile'
    | 'chat';

interface IconProps {
    name: IconName;
    size?: number;
    color?: string;
    className?: string;
}

const iconMap: Record<IconName, string> = {
    send: '➤',
    attach: '📎',
    back: '←',
    menu: '☰',
    close: '✕',
    check: '✓',
    'check-double': '✓✓',
    logout: '⎋',
    profile: '👤',
    chat: '💬',
};

export const Icon = ({
    name,
    size = 20,
    color = '#374151',
    className = '',
}: IconProps) => {
    return (
        <View className={`items-center justify-center ${className}`}>
            <View>
                {React.createElement(
                    View,
                    null,
                    React.createElement(
                        require('react-native').Text,
                        { style: { fontSize: size, color } },
                        iconMap[name],
                    ),
                )}
            </View>
        </View>
    );
};