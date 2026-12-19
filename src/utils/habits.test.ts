import { describe, it, expect } from 'vitest';
import type { Habit } from '../types';
import {
  isHabitScheduledOnDate,
  completionPercent,
  milestonesReached,
  monthRange,
  rangeDateKeys,
  buildHeatmapWeeks,
} from './habits';

const dailyHabit = (completedDates: Record<string, true>): Habit => ({
  id: 'h',
  title: 'H',
  color: 'green',
  completedDates,
  frequency: { type: 'daily' },
});

describe('isHabitScheduledOnDate', () => {
  it('daily/flexible — каждый день', () => {
    const habit: Habit = { id: 'h', title: 'H', color: 'g', frequency: { type: 'daily' } };
    expect(isHabitScheduledOnDate(habit, new Date(2026, 11, 19))).toBe(true);
    const flex: Habit = { id: 'h', title: 'H', color: 'g', frequency: { type: 'flexible', timesPerWeek: 3 } };
    expect(isHabitScheduledOnDate(flex, new Date(2026, 11, 19))).toBe(true);
  });

  it('weekly — только в выбранные дни', () => {
    // 2026-12-19 — суббота
    const sat: Habit = {
      id: 'h', title: 'H', color: 'g',
      frequency: { type: 'weekly', daysOfWeek: ['sat'] },
    };
    const mon: Habit = {
      id: 'h', title: 'H', color: 'g',
      frequency: { type: 'weekly', daysOfWeek: ['mon'] },
    };
    expect(isHabitScheduledOnDate(sat, new Date(2026, 11, 19))).toBe(true);
    expect(isHabitScheduledOnDate(mon, new Date(2026, 11, 19))).toBe(false);
  });
});

describe('completionPercent', () => {
  it('daily: считает только запланированные дни', () => {
    // период 17..19 декабря (3 дня), выполнены 17 и 18
    const habit = dailyHabit({ '2026-12-17': true, '2026-12-18': true });
    expect(completionPercent(habit, '2026-12-17', '2026-12-19')).toBe(67);
  });
});

describe('milestonesReached', () => {
  it('возвращает флаги для 7/21/66', () => {
    expect(milestonesReached(7)).toEqual({ 7: true, 21: false, 66: false });
    expect(milestonesReached(66)).toEqual({ 7: true, 21: true, 66: true });
  });
});

describe('date range helpers', () => {
  it('rangeDateKeys возвращает все ключи включительно', () => {
    expect(rangeDateKeys(new Date(2026, 11, 1), new Date(2026, 11, 3))).toEqual([
      '2026-12-01', '2026-12-02', '2026-12-03',
    ]);
  });

  it('monthRange корректно берёт границы декабря', () => {
    const { from, to } = monthRange(2026, 11);
    expect(from.getDate()).toBe(1);
    expect(to.getDate()).toBe(31);
  });
});

describe('buildHeatmapWeeks', () => {
  // 2026-12-19 — суббота
  const end = new Date(2026, 11, 19);

  it('возвращает запрошенное число недель по 7 дней', () => {
    const weeks = buildHeatmapWeeks([dailyHabit({})], 16, end);
    expect(weeks).toHaveLength(16);
    weeks.forEach((w) => expect(w.cells).toHaveLength(7));
  });

  it('последняя неделя содержит сегодняшний день и будущие даты помечены', () => {
    const weeks = buildHeatmapWeeks([dailyHabit({})], 16, end);
    const last = weeks[weeks.length - 1];
    const todayCell = last.cells.find((c) => c.dateKey === '2026-12-19');
    expect(todayCell).toBeDefined();
    expect(todayCell?.isFuture).toBe(false);
    const sunday = last.cells.find((c) => c.dateKey === '2026-12-20');
    expect(sunday?.isFuture).toBe(true);
    expect(sunday?.ratio).toBe(0);
  });

  it('ratio считается как доля выполненных среди запланированных', () => {
    const habit = dailyHabit({ '2026-12-18': true });
    const weeks = buildHeatmapWeeks([habit], 16, end);
    const cell = weeks.flatMap((w) => w.cells).find((c) => c.dateKey === '2026-12-18');
    expect(cell).toMatchObject({ done: 1, scheduled: 1, ratio: 1 });
    const empty = weeks.flatMap((w) => w.cells).find((c) => c.dateKey === '2026-12-17');
    expect(empty).toMatchObject({ done: 0, scheduled: 1, ratio: 0 });
  });

  it('будущие даты не учитываются в scheduled', () => {
    const weeks = buildHeatmapWeeks([dailyHabit({})], 16, end);
    const future = weeks.flatMap((w) => w.cells).filter((c) => c.isFuture);
    expect(future.length).toBeGreaterThan(0);
    future.forEach((c) => {
      expect(c.scheduled).toBe(0);
      expect(c.done).toBe(0);
    });
  });
});