import { useState } from 'react';
import { type Habit } from '../../types';
import { HabitCard } from '../../components/ui/HabitCard';
import { Button } from '../../components/ui/Button';
import { Plus } from 'lucide-react';
import { isHabitScheduledOnDate } from '../../utils/habits';
import { MonthlyTracker } from './MonthlyTracker';
import { MilestonesCard } from './MilestonesCard';
import { Last16WeeksCard } from './Last16WeeksCard';

export interface HabitListDesktopProps {
  habits?: Habit[];
  onToggleHabit?: (id: string) => void;
  onAddHabit?: () => void;
  onToggleDay?: (habitId: string, dateKey: string, done: boolean) => void;
}

type HabitFilter = 'all' | 'today' | 'tomorrow';

export const HabitListDesktop = ({
  habits = [],
  onToggleHabit,
  onAddHabit,
  onToggleDay,
}: HabitListDesktopProps) => {
  const [filter, setFilter] = useState<HabitFilter>('all');

  // Фильтрация привычек
  const filteredHabits = habits.filter((habit) => {
    if (filter === 'all') return true;

    const targetDate = new Date();
    if (filter === 'tomorrow') {
      targetDate.setDate(targetDate.getDate() + 1);
    }

    return isHabitScheduledOnDate(habit, targetDate);
  });

  return (
    <div className="flex w-full">
      <div className="relative flex-grow-2 p-10 pt-16 bg-white dark:bg-slate-900">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-1">Habits Board</h1>
            <p className="text-base text-slate-700 dark:text-slate-400">
              Manage and track your daily consistency
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Фильтр: All, Today, Tomorrow */}
            <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <Button
                text="All"
                variant={filter === 'all' ? 'primary' : 'ghost'}
                handleClick={() => setFilter('all')}
              />
              <Button
                text="Today"
                variant={filter === 'today' ? 'primary' : 'ghost'}
                handleClick={() => setFilter('today')}
              />
              <Button
                text="Tomorrow"
                variant={filter === 'tomorrow' ? 'primary' : 'ghost'}
                handleClick={() => setFilter('tomorrow')}
              />
            </div>

            {/* Новая привычка */}
            <button
              onClick={onAddHabit}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-dp-neon-green hover:bg-green-600 text-white text-sm font-semibold shadow transition-all"
            >
              <Plus className="w-4 h-4" /> New Habit
            </button>
          </div>
        </div>

        {/* Сетка карточек привычек */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              isFullCard
              hideToggle
              onToggleHabit={onToggleHabit}
            />
          ))}
        </div>

        {/* Месячный трекер */}
        <MonthlyTracker habits={habits} onToggleDay={onToggleDay} />

        {/* Милстоуны и хитмапа последних 16 недель */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MilestonesCard habits={habits} />
          <Last16WeeksCard habits={habits} />
        </div>
      </div>
    </div>
  );
};