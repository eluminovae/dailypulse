import { Trophy } from 'lucide-react';
import type { Habit } from '../../types';
import { bestStreak } from '../../utils/dates';
import { MILESTONE_DAYS, milestonesReached } from '../../utils/habits';
import { colorStyles } from '../../utils/colorStyles';

interface MilestonesCardProps {
  habits: Habit[];
}

export const MilestonesCard = ({ habits }: MilestonesCardProps) => {
  if (habits.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5">
      <div className="flex items-center gap-2 mb-1">
        <Trophy className="w-5 h-5 text-amber-500" />
        <h2 className="font-semibold text-slate-900 dark:text-white">Milestones</h2>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Badges at 7, 21 and 66 days in a row</p>

      <div className="space-y-3">
        {habits.map((habit) => {
          const best = bestStreak(habit.completedDates);
          const reached = milestonesReached(best);
          const style = colorStyles[habit.color] || colorStyles.lime;
          return (
            <div key={habit.id} className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate flex-1">{habit.title}</span>
              <div className="flex items-center gap-1.5">
                {MILESTONE_DAYS.map((m) => (
                  <span
                    key={m}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                      reached[m]
                        ? `${style.bgDark} ${style.text} border-transparent`
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {m}
                  </span>
                ))}
                <span className="ml-2 text-xs font-semibold text-amber-600 dark:text-amber-400">Best: {best}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};