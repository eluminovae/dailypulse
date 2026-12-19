import React from 'react';
import { type Task } from '../../types';
import { TaskItem } from './TaskItem';

interface TaskSectionProps {
  title: string;
  type: 'main' | 'side';
  tasks: Task[];
  limit: number;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export const TaskSection: React.FC<TaskSectionProps> = ({
  title,
  type,
  tasks,
  limit,
  onToggle,
  onRemove,
}) => {
  const activeTasks = tasks.filter((t) => t.status === 'active');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
        <span className="text-sm text-slate-500">
          {activeTasks.length} / {limit} active
        </span>
      </div>
      <div className="space-y-2">
        {activeTasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
        ))}
        {activeTasks.length === 0 && (
          <p className="text-sm text-slate-400 dark:text-slate-500 italic">No active {type} tasks</p>
        )}
      </div>
      {doneTasks.length > 0 && (
        <div className="mt-2">
          <p className="text-xs text-slate-400 font-medium">Completed</p>
          <div className="space-y-1 mt-1">
            {doneTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};