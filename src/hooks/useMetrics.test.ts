import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMetrics } from './useMetrics';
import { useUserStore } from '../store/useUserStore';
import { useTaskStore } from '../store/useTaskStore';
import { useHabitStore } from '../store/useHabitStore';

// Подготовка стора: один пользователь с известным XP
const seedUser = (xp: number) => {
  useUserStore.setState({ users: [{ id: 'u1', name: 'T', email: 't@e.com', theme: 'light', isLoggedIn: true, xp, coins: 0, energy: 100, lastEnergyRefresh: new Date().toISOString(), lastCheckIn: null }] });
};

describe('useMetrics', () => {
  beforeEach(() => {
    useUserStore.setState({ users: [] });
    useTaskStore.setState({ tasks: [] });
    useHabitStore.setState({ habits: [] });
  });

  it('считает статы из стора', () => {
    seedUser(500);
    useTaskStore.setState({ tasks: [
      { id: 't1', title: 'a', type: 'main' as const, difficulty: 'easy' as const, status: 'done' as const },
    ]});
    useHabitStore.setState({ habits: [
      { id: 'h1', title: 'b', color: 'green', completedDates: { '2026-12-19': true }, streak: 3, frequency: { type: 'daily' as const } },
    ]});

    const { result } = renderHook(() => useMetrics());
    expect(result.current.xp).toBe(500);
    expect(result.current.level).toBe(1);
    expect(result.current.completedTasks).toBe(1);
    expect(result.current.completedHabits).toBe(1);
    expect(result.current.streak).toBe(3);
  });

  it('начисляет уровни за XP (порог 1000)', () => {
    seedUser(1000);
    const { result } = renderHook(() => useMetrics());
    expect(result.current.level).toBe(2);
  });
});