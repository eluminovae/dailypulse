import React from 'react';
import { type Task } from '../../types';
import { Clock, Check } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onToggleTask?: (id: string) => void;
}

const badgeColors: Record<string, string> = {
  micro: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  hard: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggleTask }) => {
  const isCompleted = task.status === 'done';

  return (
    <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-xs">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Чекбокс по аналогии с HabitCard */}
        <button
          type="button"
          onClick={() => onToggleTask?.(task.id)}
          className={`shrink-0 w-5 h-5 border-2 rounded-md flex items-center justify-center transition-all ${
            isCompleted
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-500'
          }`}
          aria-label="Toggle task completion"
        >
          {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        <div className="flex flex-col justify-between gap-1 flex-1 min-w-0">
          <span
            className={`text-sm font-medium truncate ${
              isCompleted
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {task.title}
          </span>

          {/* Отображение времени выполнения */}
          {(task.dueTime || task.dueDate) && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              {task.dueTime && (
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {task.dueTime}
                </span>
              )}
              {task.dueDate && <span>{task.dueDate}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Бейдж сложности */}
      {task.difficulty && (
        <span
          className={`ml-2 text-[10px] px-2 py-0.5 rounded-md font-semibold shrink-0 uppercase tracking-wider ${
            badgeColors[task.difficulty]
          }`}
        >
          {task.difficulty}
        </span>
      )}
    </div>
  );
};