/* Átomo de entrada de texto */
import React, { useState } from 'react';
import {
    TextInput,
    View,
    // TouchableOpacity,
    TextInputProps,
} from 'react-native';
import { AppText } from '../Text';

//const StyledView = styled(View);
//const StyledTextInput = styled(TextInput);
//const StyledTouchable = styled(TouchableOpacity);

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    hint?: string;
    rightIcon?: React.ReactNode;
    className?: string;
}

export const Input = ({
    label,
    error,
    hint,
    rightIcon,
    className = '',
    ...props
}: InputProps) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View className="w-full gap-1">
            {label && (
                <AppText variant="label" className="mb-1">
                    {label}
                </AppText>
            )}

            <View
                className={`
          flex-row items-center
          border rounded-xl px-4 py-3
          bg-white
          ${isFocused ? 'border-primary-500' : 'border-gray-200'}
          ${error ? 'border-red-400' : ''}
          ${className}
        `}
            >
                <TextInput
                    className="flex-1 text-base text-gray-900"
                    placeholderTextColor="#9ca3af"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />
                {rightIcon && (
                    <View className="ml-2">{rightIcon}</View>
                )}
            </View>

            {error && (
                <AppText variant="caption" className="text-red-500 mt-1">
                    {error}
                </AppText>
            )}

            {hint && !error && (
                <AppText variant="caption" className="text-gray-400 mt-1">
                    {hint}
                </AppText>
            )}
        </View>
    );
};