/*  Creación del átomo representativo del texto en la aplicación */
import React from 'react';
import { Text, TextProps } from 'react-native';
// Esta importación es necesaria para que nativewind pueda interpretar las clases de Tailwind en el componente Text
import { cssInterop } from 'nativewind';

// Configuración de cssInterop para el componente Text, permitiendo el uso de la propiedad className
cssInterop(Text, {
    className: 'style',
});

type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';

interface AppTextProps extends TextProps {
    variant?: TextVariant;
    className?: string;
}

const variantClasses: Record<TextVariant, string> = {
    h1: 'text-3xl font-bold text-gray-900',
    h2: 'text-2xl font-bold text-gray-900',
    h3: 'text-xl font-semibold text-gray-800',
    body: 'text-base text-gray-700',
    caption: 'text-sm text-gray-500',
    label: 'text-sm font-medium text-gray-700',
};

export const AppText = ({
    variant = 'body',
    className = '',
    children,
    ...props
}: AppTextProps) => {
    return (
        <Text
            className={`${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </Text>
    );
};