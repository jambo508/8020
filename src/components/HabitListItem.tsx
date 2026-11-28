import React from 'react';
import { Pressable, Text, View } from 'react-native';

export type HabitAnswer = boolean | null;

type HabitListItemProps = {
  emoji: string;
  name: string;
  answer?: HabitAnswer;
  onAnswer?: (success: boolean) => void;
  /** Static display mode (e.g. habit setup list) with no Yes/No controls */
  readOnly?: boolean;
  onPress?: () => void;
};

export function HabitListItem({
  emoji,
  name,
  answer = null,
  onAnswer,
  readOnly = false,
  onPress,
}: HabitListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between rounded-lg border border-neutral-100 bg-neutral-0 px-4 py-3"
    >
      <View className="flex-row items-center gap-3">
        <Text className="text-xl">{emoji}</Text>
        <Text className="text-base font-medium text-neutral-900">{name}</Text>
      </View>

      {!readOnly && (
        <View className="flex-row gap-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${name}: no`}
            onPress={() => onAnswer?.(false)}
            className={[
              'h-9 w-9 items-center justify-center rounded-full border',
              answer === false
                ? 'border-danger-500 bg-danger-100'
                : 'border-neutral-200 bg-neutral-0',
            ].join(' ')}
          >
            <Text className={answer === false ? 'text-danger-700' : 'text-neutral-400'}>✕</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${name}: yes`}
            onPress={() => onAnswer?.(true)}
            className={[
              'h-9 w-9 items-center justify-center rounded-full border',
              answer === true
                ? 'border-success-500 bg-success-100'
                : 'border-neutral-200 bg-neutral-0',
            ].join(' ')}
          >
            <Text className={answer === true ? 'text-success-700' : 'text-neutral-400'}>✓</Text>
          </Pressable>
        </View>
      )}
    </Pressable>
  );
}

export default HabitListItem;
