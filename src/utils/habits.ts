import { addDays, startOfDay, addMonths, subWeeks, startOfWeek, format } from 'date-fns';
import type { Habit, Weekday } from '../types';
import { toDateKey, isDoneOnDate } from './dates';

/**
 * Привычка должна выполняться в указанную дату (по её частоте)?
 * Расписание daily/flexible — каждый день; weekly — только в выбранные дни;
 * interval — по интервалу от последнего выполнения.
 */
export const isHabitScheduledOnDate = (habit: Habit, date: Date): boolean => {
  const frequency = habit.frequency;
  if (!frequency) return true;

  if (frequency.type === 'daily' || frequency.type === 'flexible') {
    return true;
  }

  if (frequency.type === 'weekly' && frequency.daysOfWeek) {
    const daysMap: Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const currentDay = daysMap[date.getDay()];
    return frequency.daysOfWeek.includes(currentDay);
  }

  if (frequency.type === 'interval' && frequency.intervalDays) {
    if (!habit.lastCompletedDate) return true;
    const lastDate = new Date(habit.lastCompletedDate);
    const diffDays = Math.round(
      (startOfDay(date).getTime() - startOfDay(lastDate).getTime()) / (1000 * 3600 * 24)
    );
    return diffDays % frequency.intervalDays === 0;
  }

  return true;
};

/** Все ключи 'YYYY-MM-DD' между from (вкл.) и to (вкл.). */
export const rangeDateKeys = (from: Date, to: Date): string[] => {
  const keys: string[] = [];
  let cursor = startOfDay(from);
  const end = startOfDay(to);
  while (cursor.getTime() <= end.getTime()) {
    keys.push(toDateKey(cursor));
    cursor = addDays(cursor, 1);
  }
  return keys;
};

/** Ключи дней месяца (год и месяц 0-индексированы как в Date). */
export const monthRange = (
  year: number,
  month: number
): { from: Date; to: Date } => {
  const from = new Date(year, month, 1);
  const to = addMonths(from, 1);
  to.setDate(0); // последний день месяца
  return { from, to };
};

/**
 * % выполнения за период (2026-12-01 .. 2026-12-19).
 * Делится на «сколько дней должны выполняться» по расписанию.
 * Если расписание требует перебора длинного периода — ок.
 */
export const completionPercent = (
  habit: Habit,
  fromKey: string,
  toKey: string
): number => {
  const keys = rangeDateKeys(new Date(fromKey), new Date(toKey));
  let scheduled = 0;
  let done = 0;
  for (const key of keys) {
    const date = new Date(key);
    if (!isHabitScheduledOnDate(habit, date)) continue;
    scheduled++;
    if (isDoneOnDate(habit.completedDates, key)) done++;
  }
  if (scheduled === 0) return 0;
  return Math.round((done / scheduled) * 100);
};

export const MILESTONE_DAYS = [7, 21, 66] as const;

/** Какие вехи серии достигнуты для текущего/лучшего стрека. */
export const milestonesReached = (streak: number): Record<number, boolean> => {
  const res: Record<number, boolean> = {};
  for (const m of MILESTONE_DAYS) {
    res[m] = streak >= m;
  }
  return res;
};

export interface HeatmapCell {
  dateKey: string;
  /** Доля выполненных среди запланированных привычек за день, 0..1 */
  ratio: number;
  scheduled: number;
  done: number;
  isFuture: boolean;
}

export interface HeatmapWeek {
  /** Метка начала недели, например 'Dec 15' */
  label: string;
  cells: HeatmapCell[];
}

/**
 * Данные для хитмапы «Last N weeks»: колонки — недели (пн–вс),
 * строки — дни недели. Интенсивность = доля выполненных привычек
 * среди запланированных на этот день.
 */
export const buildHeatmapWeeks = (
  habits: Habit[],
  weeks = 16,
  endDate: Date = new Date()
): HeatmapWeek[] => {
  const today = startOfDay(endDate);
  const lastWeekStart = startOfWeek(today, { weekStartsOn: 1 });
  const firstWeekStart = subWeeks(lastWeekStart, weeks - 1);

  const result: HeatmapWeek[] = [];
  for (let w = 0; w < weeks; w++) {
    const weekStart = addDays(firstWeekStart, w * 7);
    const cells: HeatmapCell[] = [];
    for (let d = 0; d < 7; d++) {
      const date = addDays(weekStart, d);
      const dateKey = toDateKey(date);
      const isFuture = date.getTime() > today.getTime();
      let scheduled = 0;
      let done = 0;
      if (!isFuture) {
        for (const habit of habits) {
          if (!isHabitScheduledOnDate(habit, date)) continue;
          scheduled++;
          if (isDoneOnDate(habit.completedDates, dateKey)) done++;
        }
      }
      cells.push({
        dateKey,
        ratio: scheduled > 0 ? done / scheduled : 0,
        scheduled,
        done,
        isFuture,
      });
    }
    result.push({ label: format(weekStart, 'MMM d'), cells });
  }
  return result;
};