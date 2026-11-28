import React from 'react';
import { Text, View } from 'react-native';
import { ProgressRing } from './ProgressRing';

type MetricCardProps = {
  habitName: string;
  emoji: string;
  successDays: number;
  slipDays: number;
  rate: number;
  message: string;
};

export function MetricCard({ habitName, emoji, successDays, slipDays, rate, message }: MetricCardProps) {
  return (
    <View className="rounded-xl border border-neutral-100 bg-neutral-0 p-5">
      <View className="flex-row items-center gap-2">
        <Text className="text-xl">{emoji}</Text>
        <Text className="text-lg font-semibold text-neutral-900">{habitName}</Text>
      </View>

      <View className="mt-4 flex-row items-center gap-5">
        <ProgressRing progress={rate} size={92} strokeWidth={9} />

        <View className="flex-1 gap-1">
          <View className="flex-row justify-between">
            <Text className="text-sm text-neutral-500">Successful days</Text>
            <Text className="text-sm font-semibold text-success-700">{successDays}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-sm text-neutral-500">Slip days</Text>
            <Text className="text-sm font-semibold text-danger-700">{slipDays}</Text>
          </View>
        </View>
      </View>

      <Text className="mt-4 text-sm leading-5 text-neutral-700">{message}</Text>
    </View>
  );
}

export default MetricCard;
