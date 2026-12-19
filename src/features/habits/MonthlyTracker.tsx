import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, CalendarCheck2 } from 'lucide-react';
import { addMonths, format, isAfter, startOfDay } from 'date-fns';
import type { Habit } from '../../types';
import { isDoneOnDate, toDateKey } from '../../utils/dates';
import { monthRange } from '../../utils/habits';
import { colorStyles, type ColorStyle } from '../../utils/colorStyles';

interface MonthlyTrackerProps {
  habits: Habit[];
  onToggleDay?: (habitId: string, dateKey: string, done: boolean) => void;
}

export const MonthlyTracker = ({ habits, onToggleDay }: MonthlyTrackerProps) => {
  const [cursor, setCursor] = useState(() => new Date());
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const { from, to } = useMemo(() => monthRange(year, month), [year, month]);

  // Дни месяца как ключи 'YYYY-MM-DD'
  const dayKeys = useMemo(() => {
    const keys: string[] = [];
    for (let d = new Date(from); d.getTime() <= to.getTime(); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
      keys.push(toDateKey(d));
    }
    return keys;
  }, [from, to]);

  const todayStart = startOfDay(new Date());
  const todayKey = toDateKey(todayStart);

  const goPrev = () => setCursor((c) => addMonths(c, -1));
  const goNext = () => setCursor((c) => addMonths(c, 1));
  const goToday = () => setCursor(new Date());

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-dp-neon-green" />
          <h2 className="font-semibold text-slate-900 dark:text-white">Habit Tracker</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={goPrev}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 min-w-28 text-center">
            {format(cursor, 'MMMM yyyy')}
          </span>
          <button
            onClick={goNext}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={goToday}
            className="ml-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-dp-neon-green/10 text-dp-neon-green hover:bg-dp-neon-green/20 flex items-center gap-1"
          >
            <CalendarCheck2 className="w-3.5 h-3.5" /> Today
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Tap a square to check a day</p>

      {habits.length === 0 ? (
        <p className="text-sm text-slate-400 dark:text-slate-500 py-8 text-center border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
          No habits yet. Add one to start tracking.
        </p>
      ) : (
        <div className="relative">
          <div className="overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            <div className="min-w-max">
            {/* Заголовок с номерами дней */}
            <div className="grid grid-cols-[160px_repeat(var(--days),2rem)] gap-1 items-center mb-1"
              style={{ ['--days' as string]: dayKeys.length }}>
              <span />
              {dayKeys.map((key) => (
                <span
                  key={key}
                  className={`text-[10px] text-center font-medium ${
                    key === todayKey ? 'text-dp-neon-green font-bold' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {Number(key.slice(8, 10))}
                </span>
              ))}
            </div>

            {/* Строки привычек */}
            {habits.map((habit) => {
              const style = colorStyles[habit.color] || colorStyles.lime;
              return (
                <HabitRow key={habit.id} habit={habit} dayKeys={dayKeys} todayStart={todayStart} style={style} onToggleDay={onToggleDay} />
              );
            })}
          </div>
        </div>
          {/* Градиент-тень справа: сигнал, что контент продолжается */}
          <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-10 bg-linear-to-l from-white dark:from-slate-900 to-transparent" />
        </div>
      )}
    </section>
  );
};

interface HabitRowProps {
  habit: Habit;
  dayKeys: string[];
  todayStart: Date;
  style: ColorStyle;
  onToggleDay?: (habitId: string, dateKey: string, done: boolean) => void;
}

const HabitRow = ({ habit, dayKeys, todayStart, style, onToggleDay }: HabitRowProps) => {
  const onClick = (key: string, done: boolean) => onToggleDay?.(habit.id, key, done);

  return (
    <div className="grid grid-cols-[160px_repeat(var(--days),2rem)] gap-1 items-center py-1 border-t border-slate-100 dark:border-slate-800 first:border-t-0"
      style={{ ['--days' as string]: dayKeys.length }}>
      <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-200 pr-2">{habit.title}</span>
      {dayKeys.map((key) => {
        const done = isDoneOnDate(habit.completedDates, key);
        const date = new Date(key);
        const isFuture = isAfter(startOfDay(date), todayStart);
        return (
          <button
            key={key}
            disabled={isFuture}
            onClick={() => onClick(key, !done)}
            aria-label={`${habit.title} ${key} ${done ? 'completed' : 'not completed'}`}
            title={key}
            className={`w-7 h-7 rounded-md transition-all text-[10px] font-bold ${
              done
                ? `${style.bgDark} ${style.text}`
                : isFuture
                  ? 'bg-transparent text-transparent cursor-default'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {done ? '✓' : ''}
          </button>
        );
      })}
    </div>
  );
};