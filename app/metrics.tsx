import { Text, View } from 'react-native';
import { MetricCard, Screen } from '../src/components';
import { getEightyTwentyMessage } from '../src/lib/eightyTwenty';
import { useAppStore } from '../src/store/useAppStore';

export default function Metrics() {
  const habits = useAppStore((s) => s.habits);
  const habitStats = useAppStore((s) => s.habitStats);

  return (
    <Screen>
      <View className="gap-1">
        <Text className="text-2xl font-bold text-neutral-900">Your metrics</Text>
        <Text className="text-base text-neutral-600">
          Successful days vs. slips, and how close you are to your 80/20.
        </Text>
      </View>

      {habits.length === 0 ? (
        <Text className="text-base text-neutral-600">
          No habits yet — add one to start tracking your 80/20.
        </Text>
      ) : (
        <View className="gap-4 pb-6">
          {habits.map((habit) => {
            const stats = habitStats(habit.id);
            return (
              <MetricCard
                key={habit.id}
                habitName={habit.name}
                emoji={habit.emoji}
                successDays={stats.successDays}
                slipDays={stats.slipDays}
                rate={stats.rate}
                message={getEightyTwentyMessage(stats.successDays, stats.total)}
              />
            );
          })}
        </View>
      )}
    </Screen>
  );
}
