/* Plantilla de autenticación */
import React from 'react';
import { View, SafeAreaView, Image } from 'react-native';
import { AppText } from '../../atoms/Text';

interface AuthTemplateProps {
    children: React.ReactNode;
}

export const AuthTemplate = ({ children }: AuthTemplateProps) => {
    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1">
                {/* Header con logo */}
                <View className="items-center pt-12 pb-4">
                    <View className="w-16 h-16 bg-primary-500 rounded-2xl items-center justify-center mb-4">
                        <AppText className="text-white text-3xl font-bold">J</AppText>
                    </View>
                    <AppText variant="h2" className="text-primary-600 font-bold">
                        JobTalk
                    </AppText>
                    <AppText variant="caption" className="text-gray-400 mt-1">
                        Chat empresarial
                    </AppText>
                </View>

                {/* Contenido — el form */}
                <View className="flex-1">
                    {children}
                </View>
            </View>
        </SafeAreaView>
    );
};