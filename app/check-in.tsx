import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { Button, HabitListItem, ProgressRing, Screen } from '../src/components';
import { yesterdayKey, formatFriendlyDate } from '../src/lib/date';
import { useAppStore } from '../src/store/useAppStore';
import type { HabitAnswer } from '../src/components/HabitListItem';

export default function CheckIn() {
  const router = useRouter();
  const habits = useAppStore((s) => s.habits);
  const checkIns = useAppStore((s) => s.checkIns);
  const recordCheckIn = useAppStore((s) => s.recordCheckIn);

  const dateKey = useMemo(() => yesterdayKey(), []);

  const [answers, setAnswers] = useState<Record<string, HabitAnswer>>(() => {
    const initial: Record<string, HabitAnswer> = {};
    for (const habit of habits) {
      initial[habit.id] = checkIns[habit.id]?.[dateKey] ?? null;
    }
    return initial;
  });

  const answeredCount = Object.values(answers).filter((a) => a !== null).length;
  const progress = habits.length === 0 ? 0 : answeredCount / habits.length;
  const allAnswered = habits.length > 0 && answeredCount === habits.length;

  function handleAnswer(habitId: string, success: boolean) {
    setAnswers((prev) => ({ ...prev, [habitId]: success }));
    recordCheckIn(habitId, dateKey, success);
  }

  return (
    <Screen>
      <View className="items-center gap-2 pb-2">
        <ProgressRing progress={progress} label="Checked in" />
        <Text className="text-2xl font-bold text-neutral-900">Yesterday's check-in</Text>
        <Text className="text-sm text-neutral-500">{formatFriendlyDate(dateKey)}</Text>
      </View>

      {habits.length === 0 ? (
        <Text className="text-center text-base text-neutral-600">
          You haven't added any habits yet.
        </Text>
      ) : (
        <View className="gap-2">
          {habits.map((habit) => (
            <HabitListItem
              key={habit.id}
              name={habit.name}
              emoji={habit.emoji}
              answer={answers[habit.id] ?? null}
              onAnswer={(success) => handleAnswer(habit.id, success)}
            />
          ))}
        </View>
      )}

      <View className="pb-6 pt-2">
        <Button
          label={allAnswered ? 'See my metrics' : `Answer all to continue (${answeredCount}/${habits.length})`}
          disabled={!allAnswered}
          onPress={() => router.push('/metrics')}
        />
      </View>
    </Screen>
  );
}
