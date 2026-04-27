/* Molécula de campo de formulario */
import React from 'react';
import { View } from 'react-native';
import { Input } from '../../atoms/Input';
// import { AppText } from '../../atoms/Text';
// Quizás en el futuro se pueda agregar un texto de error o hint debajo del input, por eso se importa el AppText


interface FormFieldProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    error?: string;
    hint?: string;
    secureTextEntry?: boolean;
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    className?: string;
}

export const FormField = ({
    label,
    value,
    onChangeText,
    placeholder,
    error,
    hint,
    secureTextEntry,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
    className = '',
}: FormFieldProps) => {
    return (
        <View className={`w-full ${className}`}>
            <Input
                label={label}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                error={error}
                hint={hint}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
                autoCapitalize={autoCapitalize}
                autoCorrect={false}
            />
        </View>
    );
};