import React from 'react';
import { type Habit } from '../../types';
import { HabitCard } from '../../components/ui/HabitCard';
import { colorStyles } from '../../utils/colorStyles';
import { AddButton } from '../../components/ui/AddButton';
import { MonthlyTracker } from './MonthlyTracker';
import { MilestonesCard } from './MilestonesCard';
import { Last16WeeksCard } from './Last16WeeksCard';

interface HabitListMobileProps {
  habits: Habit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: () => void;
  onToggleDay?: (habitId: string, dateKey: string, done: boolean) => void;
}

export const HabitListMobile: React.FC<HabitListMobileProps> = ({
  habits,
  onToggleHabit,
  onAddHabit,
  onToggleDay,
}) => {
  return (
    <div className="p-4 pb-24">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Habits Board</h1>
        <AddButton btnSize="w-6 h-6" customStyles="relative static" onClick={onAddHabit} />
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {habits.map((habit) => {
          const style = colorStyles[habit.color] || colorStyles.lime;
          return (
            <HabitCard
              key={habit.id}
              habit={habit}
              style={style}
              flexStyles="flex-row"
              isFullCard={false}
              onToggleHabit={onToggleHabit}
            />
          );
        })}
      </div>

      <MonthlyTracker habits={habits} onToggleDay={onToggleDay} />

      <div className="mt-6 space-y-6">
        <MilestonesCard habits={habits} />
        <Last16WeeksCard habits={habits} />
      </div>
    </div>
  );
};