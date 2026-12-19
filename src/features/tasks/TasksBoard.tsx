import React, { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import { useUserStore } from '../../store/useUserStore';
import { AddTaskModal } from './AddTaskModal';
import { TaskSection } from '../../components/ui/TaskSection';
import { AddButton } from '../../components/ui/AddButton';
import { type Task } from '../../types';

const difficultyRewards: Record<Task['difficulty'], { xp: number; coins: number; energy: number }> = {
  micro: { xp: 10, coins: 5, energy: 5 },
  easy: { xp: 20, coins: 10, energy: 10 },
  medium: { xp: 40, coins: 20, energy: 20 },
  hard: { xp: 80, coins: 40, energy: 50 },
};

export const TasksBoard: React.FC = () => {
  const { tasks, addTask, toggleTaskStatus, removeTask } = useTasks();
  const addXp = useUserStore((state) => state.addXp);
  const addCoins = useUserStore((state) => state.addCoins);
  const spendEnergy = useUserStore((state) => state.spendEnergy);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggle = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    // Если задача была активна и становится done – награждаем
    if (task.status === 'active') {
      const reward = difficultyRewards[task.difficulty];
      addXp(reward.xp);
      addCoins(reward.coins);
      spendEnergy(reward.energy);
    }
    toggleTaskStatus(id);
  };

  const handleAdd = (newTask: Omit<Task, 'id'>) => {
    return addTask(newTask);
  };

  const mainTasks = tasks.filter((t) => t.type === 'main');
  const sideTasks = tasks.filter((t) => t.type === 'side');

  return (
    <section className="mx-auto max-w-4xl p-4 md:p-8 pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Tasks</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your daily quests</p>
        </div>
        <AddButton onClick={() => setIsModalOpen(true)} btnSize="w-6 h-6" customStyles="relative" />
      </div>

      <div className="space-y-8">
        <TaskSection
          title="Main Tasks of the Day"
          type="main"
          tasks={mainTasks}
          limit={2}
          onToggle={handleToggle}
          onRemove={removeTask}
        />
        <TaskSection
          title="Side Tasks"
          type="side"
          tasks={sideTasks}
          limit={5}
          onToggle={handleToggle}
          onRemove={removeTask}
        />
      </div>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAdd}
      />
    </section>
  );
};