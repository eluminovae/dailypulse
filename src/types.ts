import type { LucideIcon } from 'lucide-react';

export type Theme = 'light' | 'dark';

export interface Task {
  id: string;
  title: string;
  type: 'main' | 'side';          // Тип задачи
  difficulty: 'micro' | 'easy' | 'medium' | 'hard';
  status: 'active' | 'done';
  tags?: string[];
  description?: string;
  dueDate?: string;               // опционально
  dueTime?: string;               // опционально
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type HabitFrequencyType = 'daily' | 'weekly' | 'interval' | 'flexible';

export interface HabitFrequency {
  type: HabitFrequencyType;
  /** Выбранные дни недели для типа 'weekly' */
  daysOfWeek?: Weekday[];
  /** Интервал в днях для типа 'interval' (например, каждые 2 дня) */
  intervalDays?: number;
  /** Количество раз в неделю для типа 'flexible' (например, 3 раза в неделю) */
  timesPerWeek?: number;
}

export type HabitEndRuleType = 'none' | 'date' | 'count';

export interface HabitEndRule {
  type: HabitEndRuleType;
  /** Дата завершения в формате YYYY-MM-DD */
  endDate?: string;
  /** Целевое общее количество выполнений */
  targetCount?: number;
}

export interface Habit {
  id: string;
  iconKey?: string;
  title: string;
  color: string;
  /** Карта выполненных дат: ключ 'YYYY-MM-DD' → true (источник правды о выполнении) */
  completedDates?: Record<string, true>;
  /** Максимальная непрерывная серия (производный кэш) */
  streak?: number;
  description?: string;

  xp?: number;
  coins?: number;
  energy?: number;

  frequency: HabitFrequency;
  endRule?: HabitEndRule;
  completedCount?: number;
  lastCompletedDate?: string;
  targetDays?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  theme: Theme;
  isLoggedIn: boolean;
  xp: number;
  coins: number;
  energy: number;
  lastEnergyRefresh: string;
  lastCheckIn: string | null;
}

export interface Metrics {
  title: string;
  icon: LucideIcon;
  value: number;
  text?: string;
  color: string;
}