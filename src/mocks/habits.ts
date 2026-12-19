import type { Habit, Weekday } from '../types';
import { toDateKey, currentStreak } from '../utils/dates';

/** Сколько недель истории генерируем (для хитмапы "Last 16 weeks") */
export const HISTORY_WEEKS = 16;

/** Детерминированный хэш строки -> число */
const hashStr = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/** Детерминированный LCG: стабильная «случайность» между запусками */
const makeRng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

interface HabitSeed {
  id: string;
  iconKey: string;
  title: string;
  color: string;
  frequency: Habit['frequency'];
  endRule?: Habit['endRule'];
  xp?: number;
  coins?: number;
  energy?: number;
  targetDays?: number;
  /** доля пропусков 0..1 */
  skipRate: number;
}

const SEEDS: HabitSeed[] = [
  {
    id: 'habit-1',
    iconKey: 'Sun',
    title: 'Morning Meditation',
    color: 'purple',
    frequency: { type: 'daily' },
    endRule: { type: 'count', targetCount: 30 },
    xp: 10,
    coins: 5,
    energy: 5,
    skipRate: 0.12,
  },
  {
    id: 'habit-2',
    iconKey: 'Book',
    title: 'Read for 30 minutes',
    color: 'orange',
    frequency: { type: 'weekly', daysOfWeek: ['mon', 'wed', 'fri'] },
    endRule: { type: 'none' },
    xp: 15,
    coins: 8,
    energy: 6,
    skipRate: 0.2,
  },
  {
    id: 'habit-3',
    iconKey: 'Dumbbell',
    title: 'Gym Workout',
    color: 'green',
    frequency: { type: 'flexible', timesPerWeek: 3 },
    endRule: { type: 'date', endDate: '2026-12-31' },
    xp: 20,
    coins: 10,
    energy: 12,
    skipRate: 0.3,
  },
];

/** Должна ли привычка выполняться в этот день по расписанию */
const scheduledOn = (seed: HabitSeed, date: Date): boolean => {
  const freq = seed.frequency;
  if (!freq) return true;
  if (freq.type === 'weekly' && freq.daysOfWeek) {
    const map: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return freq.daysOfWeek.includes(map[date.getDay()]);
  }
  return true;
};

/** Генерирует completedDates за последние HISTORY_WEEKS недель до сегодня. */
const buildHistory = (seed: HabitSeed): Record<string, true> => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  const start = new Date(today);
  start.setDate(start.getDate() - HISTORY_WEEKS * 7);
  start.setHours(0, 0, 0, 0);

  const rng = makeRng(hashStr(seed.id));
  const completed: Record<string, true> = {};

  for (
    let d = new Date(start);
    d.getTime() <= today.getTime();
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)
  ) {
    if (!scheduledOn(seed, d)) continue;
    const isRecent = today.getTime() - d.getTime() < 3 * 24 * 3600 * 1000;
    if (!isRecent && rng() < seed.skipRate) continue;
    completed[toDateKey(d)] = true;
  }

  return completed;
};

export const mockHabits: Habit[] = SEEDS.map((seed) => {
  const completedDates = buildHistory(seed);
  const keys = Object.keys(completedDates).sort();
  return {
    id: seed.id,
    iconKey: seed.iconKey,
    title: seed.title,
    color: seed.color,
    completedDates,
    completedCount: keys.length,
    lastCompletedDate: keys[keys.length - 1],
    streak: currentStreak(completedDates),
    xp: seed.xp,
    coins: seed.coins,
    energy: seed.energy,
    frequency: seed.frequency,
    endRule: seed.endRule,
    targetDays: seed.targetDays,
  };
});