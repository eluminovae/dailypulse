import { useMemo } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { useHabitStore } from '../store/useHabitStore';
import { useUserStore } from '../store/useUserStore';
import { isDoneToday } from '../utils/dates';

const XP_FIRST_LEVEL = 1000;
const XP_MULTIPLIER = 1.2;

const getLevelData = (xp: number) => {
  let level = 1;
  let requiredXp = XP_FIRST_LEVEL;
  let totalXpForLevel = 0;
  while (xp >= requiredXp) {
    xp -= requiredXp;
    totalXpForLevel += requiredXp;
    level++;
    requiredXp = Math.floor(XP_FIRST_LEVEL * Math.pow(XP_MULTIPLIER, level - 1));
  }
  return {
    level,
    currentLevelXp: totalXpForLevel,
    nextLevelXp: totalXpForLevel + requiredXp,
    progress: xp / requiredXp,
  };
};

export const useMetrics = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const habits = useHabitStore((state) => state.habits);
  const user = useUserStore((state) => state.users[0]);

  return useMemo(() => {
    const completedTasks = tasks.filter((task) => task.status === 'done').length;
    const completedHabits = habits.filter((habit) => isDoneToday(habit.completedDates)).length;
    const streak = Math.max(0, ...habits.map((h) => h.streak ?? 0));

    const xp = user?.xp ?? 0;
    const coins = user?.coins ?? 0;
    const energy = user?.energy ?? 100;

    const { level, currentLevelXp, nextLevelXp, progress } = getLevelData(xp);

    return {
      level,
      xp,
      coins,
      energy,
      currentLevelXp,
      nextLevelXp,
      progressToNextLevel: progress,
      completedTasks,
      completedHabits,
      streak,
    };
  }, [tasks, habits, user]);
};