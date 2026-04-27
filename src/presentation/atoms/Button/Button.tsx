/* Creación del átomo Button */
import React from 'react';
import {
    TouchableOpacity,
    ActivityIndicator,
    TouchableOpacityProps,
} from 'react-native';
import { AppText } from '../Text';

// const StyledTouchable = styled(TouchableOpacity);

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
    label: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
    className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-primary-500 active:bg-primary-600',
    secondary: 'bg-white border border-primary-500 active:bg-primary-50',
    ghost: 'bg-transparent active:bg-gray-100',
    danger: 'bg-red-500 active:bg-red-600',
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-3 py-2 rounded-lg',
    md: 'px-5 py-3 rounded-xl',
    lg: 'px-6 py-4 rounded-2xl',
};

const labelVariantClasses: Record<ButtonVariant, string> = {
    primary: 'text-white font-semibold',
    secondary: 'text-primary-500 font-semibold',
    ghost: 'text-gray-700 font-medium',
    danger: 'text-white font-semibold',
};

export const Button = ({
    label,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled,
    className = '',
    ...props
}: ButtonProps) => {
    const isDisabled = disabled || isLoading;

    return (
        <TouchableOpacity
            className={`
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${isDisabled ? 'opacity-50' : 'opacity-100'}
        flex-row items-center justify-center
        ${className}
      `}
            disabled={isDisabled}
            {...props}
        >
            {isLoading ? (
                <ActivityIndicator
                    size="small"
                    color={variant === 'primary' || variant === 'danger' ? '#fff' : '#6366f1'}
                />
            ) : (
                <AppText
                    variant="label"
                    className={labelVariantClasses[variant]}
                >
                    {label}
                </AppText>
            )}
        </TouchableOpacity>
    );
};