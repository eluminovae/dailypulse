import React from 'react';
import { type Task } from '../../types';
import { Clock, Check, Trash2, Calendar } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

const difficultyColors = {
  micro: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
  easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  hard: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
};

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onRemove }) => {
  const isDone = task.status === 'done';

  return (
    <div
      className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
        isDone
          ? 'bg-slate-50/80 dark:bg-slate-900/30 border-slate-200/60 dark:border-slate-800/80'
          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-xs hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
            isDone
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-slate-300 dark:border-slate-600 hover:border-emerald-500'
          }`}
          aria-label="Toggle task status"
        >
          {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        <div className="flex flex-col flex-1 min-w-0">
          <span
            className={`text-sm font-medium truncate ${
              isDone
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-900 dark:text-white'
            }`}
          >
            {task.title}
          </span>

          <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                difficultyColors[task.difficulty]
              }`}
            >
              {task.difficulty}
            </span>

            {task.dueTime && (
              <span className="flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
                <Clock className="w-3 h-3 text-slate-400" />
                {task.dueTime}
              </span>
            )}

            {task.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                {task.dueDate}
              </span>
            )}

            {task.tags?.map((tag) => (
              <span key={tag} className="text-slate-400 dark:text-slate-500">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onRemove(task.id)}
        className="ml-3 text-slate-400 hover:text-rose-500 transition-colors p-1 shrink-0"
        aria-label="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};