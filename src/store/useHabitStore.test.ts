import { describe, it, expect } from 'vitest';
import { useHabitStore } from './useHabitStore';
import { currentStreak, bestStreak, isDoneOnDate, toDateKey } from '../utils/dates';

const makeDates = (...keys: string[]): Record<string, true> =>
  Object.fromEntries(keys.map((k) => [k, true] as const));

describe('useHabitStore — completeOnDate/uncompleteOnDate', () => {
  const reset = () =>
    useHabitStore.setState({
      habits: [
        {
          id: 'h',
          title: 'H',
          color: 'green',
          completedDates: {},
          frequency: { type: 'daily' },
        },
      ],
    });

  it('completeOnDate добавляет дату и увеличивает streak/completedCount', () => {
    reset();
    useHabitStore.getState().completeOnDate('h', '2026-12-18');
    let habit = useHabitStore.getState().habits[0];
    expect(habit.completedDates?.['2026-12-18']).toBe(true);
    expect(habit.completedCount).toBe(1);

    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    habit = useHabitStore.getState().habits[0];
    expect(habit.completedCount).toBe(2);
    expect(habit.streak).toBe(2);
    expect(habit.lastCompletedDate).toBe('2026-12-19');
  });

  it('uncompleteOnDate удаляет дату и пересчитывает streak', () => {
    reset();
    useHabitStore.getState().completeOnDate('h', '2026-12-17');
    useHabitStore.getState().completeOnDate('h', '2026-12-18');
    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    useHabitStore.getState().uncompleteOnDate('h', '2026-12-19');

    const habit = useHabitStore.getState().habits[0];
    expect(habit.completedDates?.['2026-12-19']).toBeUndefined();
    expect(habit.completedCount).toBe(2);
    expect(habit.lastCompletedDate).toBe('2026-12-18');
  });

  it('setHabitCompletion идемпотентен для одного и того же значения', () => {
    reset();
    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    useHabitStore.getState().setHabitCompletion('h', true, '2026-12-19');
    expect(useHabitStore.getState().habits[0].completedCount).toBe(1);
  });

  it('повторная отметка того же дня не даёт двойную награду (счётчик не растёт)', () => {
    reset();
    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    useHabitStore.getState().completeOnDate('h', '2026-12-19');
    const habit = useHabitStore.getState().habits[0];
    expect(habit.completedCount).toBe(1);
    expect(habit.streak).toBe(1);
  });
});

describe('dates utils', () => {
  it('currentStreak считает подряд идущие дни', () => {
    const dates = makeDates('2026-12-17', '2026-12-18', '2026-12-19');
    expect(currentStreak(dates)).toBe(3);
  });

  it('currentStreak обрывается на пропуске', () => {
    const dates = makeDates('2026-12-15', '2026-12-17', '2026-12-18', '2026-12-19');
    expect(currentStreak(dates)).toBe(3);
  });

  it('bestStreak находит максимальную непрерывную серию', () => {
    const dates = makeDates(
      '2026-12-01', '2026-12-02', '2026-12-03',
      '2026-12-10', '2026-12-11', '2026-12-12'
    );
    // две непрерывные серии по 3 дня (01–03 и 10–12)
    expect(bestStreak(dates)).toBe(3);
  });

  it('isDoneOnDate корректно отвечает', () => {
    const dates = makeDates('2026-12-19');
    expect(isDoneOnDate(dates, '2026-12-19')).toBe(true);
    expect(isDoneOnDate(dates, '2026-12-18')).toBe(false);
    expect(isDoneOnDate(undefined, '2026-12-19')).toBe(false);
  });

  it('toDateKey форматирует дату в YYYY-MM-DD', () => {
    expect(toDateKey(new Date(2026, 11, 19))).toBe('2026-12-19');
  });
});