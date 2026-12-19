import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Habit } from '../types';
import { mockHabits } from '../mocks/habits';
import { toDateKey, isDoneOnDate, currentStreak } from '../utils/dates';

interface HabitStore {
  habits: Habit[];
  addHabit: (habit: Omit<Habit, 'id'>) => void;
  updateHabit: (id: string, updates: Partial<Omit<Habit, 'id'>>) => void;
  removeHabit: (id: string) => void;
  completeOnDate: (id: string, dateKey?: string) => void;
  uncompleteOnDate: (id: string, dateKey?: string) => void;
  setHabitCompletion: (id: string, done: boolean, dateKey?: string) => void;
}

/** Обновить производные поля (streak, bestStreak, completedCount, lastCompletedDate) */
const recompute = (habit: Habit): Habit => {
  const dates = habit.completedDates ?? {};
  const keys = Object.keys(dates).sort();
  const lastCompletedDate = keys.length > 0 ? keys[keys.length - 1] : undefined;

  return {
    ...habit,
    lastCompletedDate,
    completedCount: keys.length,
    streak: currentStreak(dates),
  };
};

export const useHabitStore = create<HabitStore>()(
  persist(
    (set) => ({
      habits: mockHabits,

      addHabit: (habit) =>
        set((state) => ({
          habits: [...state.habits, recompute({ ...habit, id: crypto.randomUUID() })],
        })),

      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((item) =>
            item.id === id ? recompute({ ...item, ...updates }) : item
          ),
        })),

      removeHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        })),

      completeOnDate: (id, dateKey = toDateKey(new Date())) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;
            const dates = { ...(habit.completedDates ?? {}) };
            dates[dateKey] = true;
            return recompute({ ...habit, completedDates: dates });
          }),
        })),

      uncompleteOnDate: (id, dateKey = toDateKey(new Date())) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;
            const dates = { ...(habit.completedDates ?? {}) };
            delete dates[dateKey];
            return recompute({ ...habit, completedDates: dates });
          }),
        })),

      setHabitCompletion: (id, done, dateKey = toDateKey(new Date())) =>
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id !== id) return habit;
            if (done === isDoneOnDate(habit.completedDates, dateKey)) return habit;
            const dates = { ...(habit.completedDates ?? {}) };
            if (done) dates[dateKey] = true;
            else delete dates[dateKey];
            return recompute({ ...habit, completedDates: dates });
          }),
        })),
    }),
    {
      name: 'dailypulse-habits',
    }
  )
);