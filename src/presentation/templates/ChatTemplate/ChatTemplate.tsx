/* Plantilla de chat */
import React from 'react';
import { View, SafeAreaView, TouchableOpacity } from 'react-native';
import { AppText } from '../../atoms/Text';
import { Avatar } from '../../atoms/Avatar';

interface ChatTemplateProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
    onBack?: () => void;
    rightAction?: React.ReactNode;
}

export const ChatTemplate = ({
    children,
    title,
    subtitle,
    onBack,
    rightAction,
}: ChatTemplateProps) => {
    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Header */}
            <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-100">
                {onBack && (
                    <TouchableOpacity
                        onPress={onBack}
                        className="mr-3 p-1"
                    >
                        <AppText className="text-primary-500 text-xl">←</AppText>
                    </TouchableOpacity>
                )}

                <Avatar name={title} size="sm" />

                <View className="flex-1 ml-3">
                    <AppText variant="label" className="text-gray-900" numberOfLines={1}>
                        {title}
                    </AppText>
                    {subtitle && (
                        <AppText variant="caption" className="text-gray-400">
                            {subtitle}
                        </AppText>
                    )}
                </View>

                {rightAction && (
                    <View className="ml-2">{rightAction}</View>
                )}
            </View>

            {/* Contenido */}
            <View className="flex-1">
                {children}
            </View>
        </SafeAreaView>
    );
};