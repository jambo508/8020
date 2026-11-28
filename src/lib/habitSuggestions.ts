export type HabitSuggestion = {
  id: string;
  name: string;
  emoji: string;
};

export const HABIT_SUGGESTIONS: HabitSuggestion[] = [
  { id: 'suggest-spanish', name: 'Learn Spanish', emoji: '🗣️' },
  { id: 'suggest-no-vaping', name: 'No vaping', emoji: '🚭' },
  { id: 'suggest-pushups', name: '10 push-ups', emoji: '💪' },
  { id: 'suggest-walk-home', name: 'Walk home from work', emoji: '🚶' },
  { id: 'suggest-less-alcohol', name: 'Reduce alcohol', emoji: '🍷' },
  { id: 'suggest-read', name: 'Read 10 pages', emoji: '📖' },
  { id: 'suggest-sleep', name: 'In bed by 11pm', emoji: '🌙' },
  { id: 'suggest-water', name: 'Drink enough water', emoji: '💧' },
];
