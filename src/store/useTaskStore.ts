import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task } from '../types';
import { mockTasks } from '../mocks/tasks';

const MAX_MAIN_ACTIVE = 2;
const MAX_SIDE_ACTIVE = 5;

interface TaskStore {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => { success: boolean; message?: string };
  updateTask: (id: string, updates: Partial<Omit<Task, 'id'>>) => void;
  toggleTaskStatus: (id: string) => void;
  removeTask: (id: string) => void;
  getActiveTasksByType: (type: 'main' | 'side') => Task[];
  getDoneTasks: () => Task[];
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: mockTasks, // <-- используем моки

      addTask: (task) => {
        const { tasks } = get();
        const activeOfType = tasks.filter(
          (t) => t.type === task.type && t.status === 'active'
        );
        const limit = task.type === 'main' ? MAX_MAIN_ACTIVE : MAX_SIDE_ACTIVE;
        if (activeOfType.length >= limit) {
          return {
            success: false,
            message: `Cannot add more ${task.type} tasks. Limit: ${limit}`,
          };
        }
        const newTask: Task = { ...task, id: crypto.randomUUID() };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
        return { success: true };
      },

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        })),

      toggleTaskStatus: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: task.status === 'active' ? 'done' : 'active',
                }
              : task
          ),
        })),

      removeTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      getActiveTasksByType: (type) => {
        const { tasks } = get();
        return tasks.filter((t) => t.type === type && t.status === 'active');
      },

      getDoneTasks: () => {
        const { tasks } = get();
        return tasks.filter((t) => t.status === 'done');
      },
    }),
    {
      name: 'dailypulse-tasks',
    }
  )
);