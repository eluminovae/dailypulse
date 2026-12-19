import { useHabits } from '../../hooks/useHabits';
import { useTasks } from '../../hooks/useTasks';
import { useUserStore } from '../../store/useUserStore';
import { isDoneToday } from '../../utils/dates';
import DashboardDesktop from './DashboardDesktop';
import DashboardMobile from './DashboardMobile';

export default function DashboardPage() {
  const { habits, setHabitCompletion } = useHabits();
  const { tasks, toggleTaskStatus } = useTasks();
  const addXp = useUserStore((state) => state.addXp);
  const removeXp = useUserStore((state) => state.removeXp);
  const addCoins = useUserStore((state) => state.addCoins);
  const removeCoins = useUserStore((state) => state.removeCoins);
  const spendEnergy = useUserStore((state) => state.spendEnergy);
  const refundEnergy = useUserStore((state) => state.refundEnergy);

  const handleToggleHabit = (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;

    const xp = habit.xp ?? 10;
    const coins = habit.coins ?? 5;
    const energy = habit.energy ?? 5;

    if (!isDoneToday(habit.completedDates)) {
      addXp(xp);
      addCoins(coins);
      spendEnergy(energy);
    } else {
      removeXp(xp);
      removeCoins(coins);
      refundEnergy(energy);
    }

    setHabitCompletion(id, !isDoneToday(habit.completedDates));
  };

  const handleToggleTask = (id: string) => {
    toggleTaskStatus(id);
  };

  return (
    <>
      <div className="hidden md:block">
        <DashboardDesktop
          habits={habits}
          tasks={tasks}
          onToggleHabit={handleToggleHabit}
        />
      </div>
      <div className="block md:hidden">
        <DashboardMobile
          habits={habits}
          tasks={tasks}
          onToggleHabit={handleToggleHabit}
          onToggleTask={handleToggleTask}
        />
      </div>
    </>
  );
}