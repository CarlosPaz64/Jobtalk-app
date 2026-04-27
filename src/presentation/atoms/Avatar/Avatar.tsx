/* Átomo de avatar */
import React from 'react';
import { View, Image } from 'react-native';
import { AppText } from '../Text';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
    name: string;
    imageUrl?: string | null;
    size?: AvatarSize;
    className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
};

const textSizeClasses: Record<AvatarSize, string> = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg',
    xl: 'text-2xl',
};

const getInitials = (name: string): string => {
    return name
        .split(' ')
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase();
};

const getColorFromName = (name: string): string => {
    const colors = [
        'bg-violet-500',
        'bg-blue-500',
        'bg-green-500',
        'bg-orange-500',
        'bg-pink-500',
        'bg-teal-500',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
};

export const Avatar = ({
    name,
    imageUrl,
    size = 'md',
    className = '',
}: AvatarProps) => {
    if (imageUrl) {
        return (
            <Image
                source={{ uri: imageUrl }}
                className={`${sizeClasses[size]} rounded-full ${className}`}
            />
        );
    }

    return (
        <View
            className={`
        ${sizeClasses[size]}
        ${getColorFromName(name)}
        rounded-full
        items-center justify-center
        ${className}
      `}
        >
            <AppText
                className={`${textSizeClasses[size]} text-white font-bold`}
            >
                {getInitials(name)}
            </AppText>
        </View>
    );
};