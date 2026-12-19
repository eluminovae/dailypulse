import { format, parseISO, startOfDay } from 'date-fns';

/**
 * Ключ даты в формате YYYY-MM-DD (локальная дата).
 * Используется как ключ в completedDates у привычки.
 */
export const toDateKey = (date: Date): string => format(date, 'yyyy-MM-dd');

export const todayKey = (): string => toDateKey(new Date());

/** Привычка выполнена сегодня? */
export const isDoneToday = (
  completedDates: Record<string, true> | undefined
): boolean => {
  if (!completedDates) return false;
  return !!completedDates[todayKey()];
};

/** Привычка выполнена в указанную дату? */
export const isDoneOnDate = (
  completedDates: Record<string, true> | undefined,
  dateKey: string
): boolean => {
  if (!completedDates) return false;
  return !!completedDates[dateKey];
};

/** Подряд идущие завершённые дни от последней даты назад до пропуска. */
export const currentStreak = (
  completedDates: Record<string, true> | undefined
): number => {
  if (!completedDates) return 0;

  const keys = Object.keys(completedDates).sort();
  if (keys.length === 0) return 0;

  // Идём от самой поздней даты назад, считаем подряд
  let streak = 0;
  for (let i = keys.length - 1; i >= 0; i--) {
    const current = parseISO(keys[i]);
    // Ожидаемая предыдущая дата при непрерывности
    let expected: Date;
    if (i === keys.length - 1) {
      // последняя — просто берём как есть; допустим сегодня/вчера без строгости
      expected = current;
    } else {
      expected = new Date(parseISO(keys[i + 1]).getTime() - 24 * 60 * 60 * 1000);
    }
    if (toDateKey(current) === toDateKey(expected) || i === keys.length - 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

/** Максимальная непрерывная последовательность завершённых дней. */
export const bestStreak = (
  completedDates: Record<string, true> | undefined
): number => {
  if (!completedDates) return 0;

  const keys = Object.keys(completedDates).sort();
  if (keys.length === 0) return 0;

  let best = 1;
  let run = 1;
  for (let i = 1; i < keys.length; i++) {
    const prev = parseISO(keys[i - 1]);
    const current = parseISO(keys[i]);
    const gapDays = Math.round(
      (startOfDay(current).getTime() - startOfDay(prev).getTime()) / (24 * 60 * 60 * 1000)
    );
    if (gapDays === 1) {
      run++;
      best = Math.max(best, run);
    } else {
      run = 1;
    }
  }
  return best;
};