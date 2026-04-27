/* Molécula de indicador de escritura */
import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { AppText } from '../../atoms/Text';

interface TypingIndicatorProps {
    userName?: string;
}

const Dot = ({ delay }: { delay: number }) => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.delay(delay),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 400,
                    useNativeDriver: true,
                }),
            ]),
        );
        animation.start();
        return () => animation.stop();
    }, [delay, opacity]);

    return (
        <Animated.View
            style={{ opacity }}
            className="w-2 h-2 rounded-full bg-gray-400 mx-0.5"
        />
    );
};

export const TypingIndicator = ({ userName }: TypingIndicatorProps) => {
    return (
        <View className="flex-row items-center mx-4 my-1">
            <View className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 flex-row items-center shadow-sm border border-gray-100">
                <Dot delay={0} />
                <Dot delay={200} />
                <Dot delay={400} />
            </View>
            {userName && (
                <AppText variant="caption" className="text-gray-400 ml-2">
                    {userName} está escribiendo...
                </AppText>
            )}
        </View>
    );
};