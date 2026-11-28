import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

type TextFieldProps = TextInputProps & {
  label?: string;
  error?: string;
};

export function TextField({ label, error, className, ...inputProps }: TextFieldProps) {
  return (
    <View className="w-full gap-1.5">
      {label ? <Text className="text-sm font-medium text-neutral-700">{label}</Text> : null}
      <TextInput
        placeholderTextColor="#9D9DA8"
        className={[
          'w-full rounded-lg border px-4 py-3 text-base text-neutral-900',
          error ? 'border-danger-500' : 'border-neutral-200',
          className ?? '',
        ].join(' ')}
        {...inputProps}
      />
      {error ? <Text className="text-xs text-danger-700">{error}</Text> : null}
    </View>
  );
}

export default TextField;
