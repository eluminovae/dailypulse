import { useState } from 'react';
import { useHabits } from '../../hooks/useHabits';
import { useUserStore } from '../../store/useUserStore';
import { isDoneToday, todayKey } from '../../utils/dates';
import { HabitListDesktop } from './HabitListDesktop';
import { HabitListMobile } from './HabitListMobile';
import { CreateHabitModal } from './CreateHabitModal';

export default function HabitsListPage() {
  const { habits, setHabitCompletion, addHabit } = useHabits();
  const addXp = useUserStore((state) => state.addXp);
  const removeXp = useUserStore((state) => state.removeXp);
  const addCoins = useUserStore((state) => state.addCoins);
  const removeCoins = useUserStore((state) => state.removeCoins);
  const spendEnergy = useUserStore((state) => state.spendEnergy);
  const refundEnergy = useUserStore((state) => state.refundEnergy);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  // Отметка конкретного дня в месячном трекере.
  // Награда начисляется/возвращается только за СЕГОДНЯ и лишь при
  // фактическом переходе «не выполнено → выполнено» (наоборот — возврат).
  // Прошлые даты (задним числом) просто фиксируют историю без ресурсов.
  const handleToggleDay = (id: string, dateKey: string, done: boolean) => {
    const isToday = dateKey === todayKey();
    if (isToday) {
      const habit = habits.find((h) => h.id === id);
      if (!habit) return;
      const wasDone = isDoneToday(habit.completedDates);
      if (!wasDone && done) {
        addXp(habit.xp ?? 10);
        addCoins(habit.coins ?? 5);
        spendEnergy(habit.energy ?? 5);
      } else if (wasDone && !done) {
        removeXp(habit.xp ?? 10);
        removeCoins(habit.coins ?? 5);
        refundEnergy(habit.energy ?? 5);
      }
    }
    setHabitCompletion(id, done, dateKey);
  };

  return (
    <>
      <div className="hidden md:block">
        <HabitListDesktop
          habits={habits}
          onToggleHabit={handleToggleHabit}
          onAddHabit={() => setIsModalOpen(true)}
          onToggleDay={handleToggleDay}
        />
      </div>
      <div className="block md:hidden">
        <HabitListMobile
          habits={habits}
          onToggleHabit={handleToggleHabit}
          onAddHabit={() => setIsModalOpen(true)}
          onToggleDay={handleToggleDay}
        />
      </div>

      {isModalOpen && (
        <CreateHabitModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={(newHabit) => {
            addHabit(newHabit);
            setIsModalOpen(false);
          }}
        />
      )}
    </>
  );
}