import { useRef } from 'react';
import { Flame, RotateCcw, BrickWallFire } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Task, Habit } from '../../types';
import { colorStyles } from '../../utils/colorStyles';
import { HabitCard } from '../../components/ui/HabitCard';
import { MetricsCard } from '../../components/ui/MetricsCard';
import { TaskCard } from '../../components/ui/TaskCard';
import { useMetrics } from '../../hooks/useMetrics';

export interface DashboardDesktopProps {
  habits?: Habit[];
  tasks?: Task[];
  onToggleHabit?: (id: string) => void;
}

export const DashboardDesktop = ({
  habits = [],
  tasks = [],
  onToggleHabit,
}: DashboardDesktopProps) => {
  const metrics = useMetrics();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += e.deltaY;
    }
  };

  const metricsData = [
    { title: 'Current Active Streaks', icon: Flame, value: metrics.streak, text: 'Streaks', color: 'orange' },
    {
      title: 'In Progress',
      icon: RotateCcw,
      value: tasks.filter((t) => t.status === 'active').length, // исправлено
      text: 'Tasks',
      color: 'purple',
    },
    {
      title: 'Most Consistent Habit',
      icon: BrickWallFire,
      value: habits.length > 0 ? Math.max(...habits.map((h) => h.streak ?? 0)) : 0,
      text: 'streak',
      color: 'green',
    },
  ];

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">

      <div className="grid grid-cols-12 gap-8">
        <div className="flex flex-col gap-8 col-span-8">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Dailies</h2>
              <Link
                to="/habits"
                className="text-sm text-dp-neon-green hover:text-green-300 dark:text-green-400 font-medium flex items-center gap-1"
              >
                View all dailies
              </Link>
            </div>

            <div className="relative w-full">
              <div
                ref={scrollContainerRef}
                onWheel={handleWheel}
                className="flex flex-row items-center gap-4 pl-1 overflow-x-auto select-none scrollbar-none [&::-webkit-scrollbar]:hidden"
              >
                {habits.map((habit) => {
                  const style = colorStyles[habit.color] || colorStyles.lime;
                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      style={style}
                      flexStyles="flex-col"
                      onToggleHabit={onToggleHabit}
                    />
                  );
                })}
              </div>
              <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-16 bg-linear-to-l from-slate-50/90 dark:from-slate-800 to-transparent rounded-r-xl" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 w-full">
            {metricsData.map((item) => (
              <MetricsCard key={item.title} item={item} iconSize="w-5 h-5" flexStyles="flex-row items-center" />
            ))}
          </div>
        </div>

        <div className="col-span-4">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Active Quests</h2>
            <Link
              to="/tasks"
              className="text-sm text-dp-neon-green hover:text-green-300 dark:text-green-400 font-medium flex items-center gap-1"
            >
              View all quests
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {tasks.filter((t) => t.status === 'active').slice(0, 3).map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardDesktop;