import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Habit = {
  id: string;
  name: string;
  emoji: string;
  createdAt: string;
};

// checkIns[habitId][dateKey] = true (did it / success) | false (slipped)
export type CheckIns = Record<string, Record<string, boolean>>;

type AppState = {
  email: string | null;
  habits: Habit[];
  checkIns: CheckIns;
  signIn: (email: string) => void;
  signOut: () => void;
  addHabit: (name: string, emoji?: string) => Habit;
  removeHabit: (habitId: string) => void;
  recordCheckIn: (habitId: string, dateKey: string, success: boolean) => void;
  habitStats: (habitId: string) => { successDays: number; slipDays: number; total: number; rate: number };
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      email: null,
      habits: [],
      checkIns: {},

      signIn: (email) => set({ email }),
      signOut: () => set({ email: null }),

      addHabit: (name, emoji = '✅') => {
        const habit: Habit = {
          id: `habit-${Date.now()}-${Math.round(Math.random() * 1e6)}`,
          name,
          emoji,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ habits: [...state.habits, habit] }));
        return habit;
      },

      removeHabit: (habitId) =>
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== habitId),
        })),

      recordCheckIn: (habitId, dateKey, success) =>
        set((state) => ({
          checkIns: {
            ...state.checkIns,
            [habitId]: {
              ...state.checkIns[habitId],
              [dateKey]: success,
            },
          },
        })),

      habitStats: (habitId) => {
        const entries = Object.values(get().checkIns[habitId] ?? {});
        const total = entries.length;
        const successDays = entries.filter(Boolean).length;
        const slipDays = total - successDays;
        const rate = total === 0 ? 0 : successDays / total;
        return { successDays, slipDays, total, rate };
      },
    }),
    {
      name: '8020-app-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
