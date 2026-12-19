import { Astroid, CircleEuro, Zap } from 'lucide-react';
import { format } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { useUserStore } from '../../store/useUserStore';
import { useMetrics } from '../../hooks/useMetrics';

export const Header = () => {
  const user = useUserStore((state) => state.users[0]);
  const { level, xp, nextLevelXp, progressToNextLevel } = useMetrics();
  const formattedDate = format(new Date(), 'EEEE, d MMMM yyyy', { locale: enUS });

  // Если пользователь не залогинен, можно ничего не показывать или показать заглушку
  // if (!user) return null;

  // Используем значения по умолчанию на случай, если поля отсутствуют
  const coins = user.coins ?? 0;
  const energy = user.energy ?? 100;

  return (
    <div className="w-full bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto text-[14px] leading-none font-bold">
        <div className="flex gap-10 items-center flex-wrap">
          {/* Level */}
          <div className="flex gap-1 items-center">
            <span className="align-middle w-8 h-8 p-2 rounded-full bg-dp-neon-green/20 flex items-center justify-center">
              {level}
            </span>
            <span>Level</span>
          </div>

          {/* XP */}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1 items-center font-semibold">
              <Astroid className="stroke-dp-neon-green" />
              <span>
                {xp} / {nextLevelXp}
              </span>
              <span>XP</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-2 bg-dp-neon-green rounded-full transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, progressToNextLevel * 100)}%` }}
              />
            </div>
          </div>

          {/* Coins */}
          <div className="flex gap-1 items-center">
            <CircleEuro className="stroke-dp-neon-green" />
            <span>{coins}</span>
          </div>

          {/* Energy */}
          <div className="flex gap-1 items-center">
            <Zap className="stroke-dp-neon-green" />
            <span>
              {energy} / 100
            </span>
          </div>
        </div>
        <span className="text-slate-400 font-mono text-sm">
          {formattedDate.toLowerCase()}
        </span>
      </div>
    </div>
  );
};