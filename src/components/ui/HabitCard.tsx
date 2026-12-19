import { type Habit } from '../../types';
import { Flame, Check, Zap, CircleEuro, Sparkles } from 'lucide-react';
import { iconMap } from '../../utils/iconMap';
import { isDoneToday, toDateKey } from '../../utils/dates';
import { completionPercent, monthRange } from '../../utils/habits';
import { colorStyles, type ColorStyle } from '../../utils/colorStyles';

interface HabitCardProps {
  habit: Habit;
  flexStyles?: string;
  isFullCard?: boolean;
  style?: ColorStyle;
  hideToggle?: boolean;
  onToggleHabit?: (id: string) => void;
}

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const HabitCard = ({
  habit,
  style,
  flexStyles = '',
  isFullCard = false,
  hideToggle = false,
  onToggleHabit,
}: HabitCardProps) => {
  const IconComponent = habit.iconKey ? iconMap[habit.iconKey] : null;

  // Выполнена ли привычка сегодня
  const isCompleted = isDoneToday(habit.completedDates);

  // Процент выполнения за текущий месяц
  const now = new Date();
  const { from, to } = monthRange(now.getFullYear(), now.getMonth());
  const monthPercent = completionPercent(habit, toDateKey(from), toDateKey(to));

  // Цвет кольца: предпочитаем stroke из карты цветов, иначе дефолт
  const stroke = style?.stroke ?? colorStyles.lime.stroke;

  // Дефолтные значения ресурсов
  const xpReward = habit.xp ?? 10;
  const coinsReward = habit.coins ?? 5;
  const energyCost = habit.energy ?? 5;

  // SVG-параметры кольца (константа радиуса/длины окружности)
  const R = 18;
  const CIRC = 2 * Math.PI * R;

  return (
    <div className="flex flex-col justify-between gap-4 p-4 min-w-60 rounded-xl border border-slate-300 dark:border-slate-700/60 bg-white dark:bg-slate-900/40 hover:border-slate-300 dark:hover:border-slate-600 transition-all">
      <div className={`relative flex ${flexStyles} items-start gap-4`}>
        {!hideToggle && (
          <button
            onClick={() => onToggleHabit?.(habit.id)}
            className={`absolute top-0 right-0 w-5 h-5 border-2 rounded-sm flex items-center justify-center transition-all ${
              isCompleted
                ? 'bg-dp-neon-green border-dp-neon-green text-white'
                : 'border-slate-300 dark:border-slate-600 hover:border-dp-neon-green'
            }`}
          >
            {isCompleted && <Check className="w-3.5 h-3.5" />}
          </button>
        )}

        {/* Кольцо прогресса выполнения за месяц */}
        <div className="relative w-11 h-11">
          <svg viewBox="0 0 44 44" className="w-11 h-11 -rotate-90">
            <circle cx="22" cy="22" r={R} fill="none" strokeWidth="4" className="stroke-slate-200 dark:stroke-slate-700" />
            <circle
              cx="22"
              cy="22"
              r={R}
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - monthPercent / 100)}
              className={stroke}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-700 dark:text-slate-200">
            {monthPercent}%
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {IconComponent && <IconComponent className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />}
            <h3
              className={`font-semibold truncate ${
                isCompleted
                  ? 'line-through text-slate-400 dark:text-slate-500'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {habit.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-amber-500 font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              {habit.streak ?? 0} Day Streak
            </span>
          </div>

          {/* Награды и стоимость энергии */}
          <div className="flex items-center gap-2.5 mt-2 text-xs font-semibold">
            <span className="flex items-center gap-0.5 text-emerald-500" title="XP Reward">
              <Sparkles className="w-3 h-3" />+{xpReward} XP
            </span>
            <span className="flex items-center gap-0.5 text-amber-500" title="Coins Reward">
              <CircleEuro className="w-3 h-3" />+{coinsReward}
            </span>
            <span className="flex items-center gap-0.5 text-sky-500 dark:text-sky-400" title="Energy Cost">
              <Zap className="w-3 h-3" />-{energyCost} Energy
            </span>
          </div>
        </div>
      </div>

      {isFullCard && (
        <div className="flex gap-1 self-end">
          {WEEKDAYS.map((day) => (
            <span key={day} className="text-sm text-slate-300 dark:text-slate-600 uppercase text-[10px]">
              {day}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};