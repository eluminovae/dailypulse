import React from 'react';
import { Flame, CheckCircle2, Plus, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Task, Habit } from '../../types';
import { isDoneToday } from '../../utils/dates';

export interface DashboardMobileProps {
  userName?: string;
  habits?: Habit[];
  tasks?: Task[];
  onToggleHabit?: (id: string) => void;
  onToggleTask?: (id: string) => void;
}

export const DashboardMobile: React.FC<DashboardMobileProps> = ({
  userName = 'Alex',
  habits = [],
  tasks = [],
  onToggleHabit,
  onToggleTask,
}) => {
  const completedHabitsCount = habits.filter((h) => isDoneToday(h.completedDates)).length;

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Today</p>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Hello, {userName}! 👋</h1>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 px-3 py-1.5 rounded-full font-bold text-sm">
          <Flame className="w-4 h-4 fill-amber-500" />
          <span>{Math.max(0, ...habits.map((h) => h.streak ?? 0))}</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-5 text-white shadow-md">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-indigo-100">Daily focus</span>
          <Zap className="w-5 h-5 text-yellow-300" />
        </div>
        <div className="text-3xl font-extrabold mb-1">
          {completedHabitsCount} / {habits.length}
        </div>
        <p className="text-xs text-indigo-200">habits completed today</p>
      </div>

      {/* Habits */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Habits</h2>
          <Link to="/habits" className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-0.5">
            All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="space-y-2.5">
          {habits.slice(0, 3).map((habit) => (
            <div
              key={habit.id}
              onClick={() => onToggleHabit?.(habit.id)}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all active:scale-[0.98] ${
                isDoneToday(habit.completedDates)
                  ? 'bg-emerald-500/10 border-emerald-500/30 dark:bg-emerald-950/20'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    isDoneToday(habit.completedDates)
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {isDoneToday(habit.completedDates) && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div>
                  <h3 className={`text-sm font-semibold ${isDoneToday(habit.completedDates) ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                    {habit.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <Flame className="w-3 h-3 text-amber-500" /> {habit.streak ?? 0} d.
                  </p>
                </div>
              </div>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: habit.color }} />
            </div>
          ))}
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Tasks</h2>
          <Link to="/tasks" className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
            <Plus className="w-4 h-4" />
          </Link>
        </div>
        <div className="space-y-2">
          {tasks.filter((t) => t.status === 'active').slice(0, 3).map((task) => (
            <div key={task.id} className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.status === 'done'}
                  onChange={() => onToggleTask?.(task.id)}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium">{task.title}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                task.difficulty === 'hard' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' :
                task.difficulty === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                task.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300' :
                'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
              }`}>
                {task.difficulty}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardMobile;