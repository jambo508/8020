import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
};

const containerByVariant: Record<ButtonVariant, string> = {
  primary: 'bg-accent-500 active:bg-accent-600',
  secondary: 'bg-neutral-100 active:bg-neutral-200',
  ghost: 'bg-transparent active:bg-neutral-100',
};

const textByVariant: Record<ButtonVariant, string> = {
  primary: 'text-neutral-0',
  secondary: 'text-neutral-900',
  ghost: 'text-accent-600',
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = true,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      onPress={isDisabled ? undefined : onPress}
      className={[
        'flex-row items-center justify-center rounded-lg px-4 py-3',
        fullWidth ? 'w-full' : '',
        containerByVariant[variant],
        isDisabled ? 'opacity-50' : '',
      ].join(' ')}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : '#6D4FEE'} />
      ) : (
        <Text className={['text-base font-semibold', textByVariant[variant]].join(' ')}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export default Button;
