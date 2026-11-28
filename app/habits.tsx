import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Screen, TextField } from '../src/components';
import { HABIT_SUGGESTIONS } from '../src/lib/habitSuggestions';
import { useAppStore } from '../src/store/useAppStore';

export default function Habits() {
  const router = useRouter();
  const habits = useAppStore((s) => s.habits);
  const addHabit = useAppStore((s) => s.addHabit);
  const removeHabit = useAppStore((s) => s.removeHabit);
  const [customName, setCustomName] = useState('');

  const addedNames = new Set(habits.map((h) => h.name));

  function handleAddSuggestion(name: string, emoji: string) {
    if (addedNames.has(name)) return;
    addHabit(name, emoji);
  }

  function handleAddCustom() {
    const name = customName.trim();
    if (!name) return;
    addHabit(name);
    setCustomName('');
  }

  return (
    <Screen>
      <View className="gap-1">
        <Text className="text-2xl font-bold text-neutral-900">Choose your habits</Text>
        <Text className="text-base text-neutral-600">
          Pick a few to start, or add your own. You can change these anytime.
        </Text>
      </View>

      {habits.length > 0 && (
        <View className="gap-2">
          <Text className="text-sm font-semibold text-neutral-500">Your habits</Text>
          {habits.map((habit) => (
            <View
              key={habit.id}
              className="flex-row items-center justify-between rounded-lg border border-neutral-100 bg-neutral-0 px-4 py-3"
            >
              <Text className="text-base text-neutral-900">
                {habit.emoji} {habit.name}
              </Text>
              <Pressable onPress={() => removeHabit(habit.id)}>
                <Text className="text-sm text-danger-700">Remove</Text>
              </Pressable>
            </View>
          ))}
        </View>
      )}

      <View className="gap-2">
        <Text className="text-sm font-semibold text-neutral-500">Add your own</Text>
        <View className="flex-row gap-2">
          <View className="flex-1">
            <TextField
              placeholder="e.g. Meditate for 5 minutes"
              value={customName}
              onChangeText={setCustomName}
              onSubmitEditing={handleAddCustom}
            />
          </View>
          <Button label="Add" variant="secondary" fullWidth={false} onPress={handleAddCustom} />
        </View>
      </View>

      <View className="gap-2">
        <Text className="text-sm font-semibold text-neutral-500">Suggestions</Text>
        <View className="gap-2">
          {HABIT_SUGGESTIONS.map((suggestion) => {
            const added = addedNames.has(suggestion.name);
            return (
              <Pressable
                key={suggestion.id}
                disabled={added}
                onPress={() => handleAddSuggestion(suggestion.name, suggestion.emoji)}
                className={[
                  'flex-row items-center justify-between rounded-lg border px-4 py-3',
                  added ? 'border-neutral-100 bg-neutral-100' : 'border-neutral-100 bg-neutral-0',
                ].join(' ')}
              >
                <Text className="text-base text-neutral-900">
                  {suggestion.emoji} {suggestion.name}
                </Text>
                <Text className={added ? 'text-sm text-success-700' : 'text-sm text-accent-600'}>
                  {added ? 'Added' : 'Add'}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View className="pb-6 pt-2">
        <Button
          label="Continue"
          disabled={habits.length === 0}
          onPress={() => router.push('/check-in')}
        />
      </View>
    </Screen>
  );
}
