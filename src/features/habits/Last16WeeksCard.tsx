import { useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import type { Habit } from '../../types';
import { buildHeatmapWeeks, type HeatmapCell } from '../../utils/habits';

interface Last16WeeksCardProps {
  habits: Habit[];
  weeks?: number;
}

const cellClass = (cell: HeatmapCell): string => {
  if (cell.isFuture || cell.ratio <= 0) return 'bg-slate-100 dark:bg-slate-800';
  if (cell.ratio < 0.5) return 'bg-green-200 dark:bg-green-900';
  if (cell.ratio < 1) return 'bg-green-400 dark:bg-green-700';
  return 'bg-green-600 dark:bg-green-500';
};

const LEGEND_CLASSES = [
  'bg-slate-100 dark:bg-slate-800',
  'bg-green-200 dark:bg-green-900',
  'bg-green-400 dark:bg-green-700',
  'bg-green-600 dark:bg-green-500',
];

export const Last16WeeksCard = ({ habits, weeks = 16 }: Last16WeeksCardProps) => {
  const data = useMemo(() => buildHeatmapWeeks(habits, weeks), [habits, weeks]);

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5">
      <div className="flex items-center gap-2 mb-1">
        <BarChart3 className="w-5 h-5 text-dp-neon-green" />
        <h2 className="font-semibold text-slate-900 dark:text-white">Last {weeks} weeks</h2>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">All habits together</p>

      <div className="flex gap-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
        {data.map((week) => (
          <div
            key={week.label}
            className="flex flex-col gap-1"
            title={`Week of ${week.label}`}
          >
            {week.cells.map((cell) => (
              <span
                key={cell.dateKey}
                title={`${cell.dateKey}: ${cell.done}/${cell.scheduled}`}
                className={`w-3 h-3 rounded-sm ${cellClass(cell)}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mt-4 text-xs text-slate-500 dark:text-slate-400">
        <span>Less</span>
        {LEGEND_CLASSES.map((cls) => (
          <span key={cls} className={`w-3 h-3 rounded-sm ${cls}`} />
        ))}
        <span>More</span>
      </div>
    </section>
  );
};