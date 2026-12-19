import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import SideBar from './SideBar';
import { Header } from './Header';
import { MorningCheckInModal } from '../../components/ui/MorningCheckInModal';
import { useUserStore } from '../../store/useUserStore';

export default function MainLayout() {
  const user = useUserStore((state) => state.users[0]);
  const refreshEnergy = useUserStore((state) => state.refreshEnergy);

  // Производное состояние: показываем чекин, если сегодня ещё не чекинились
  const now = new Date();
  const needsCheckIn =
    !!user && (!user.lastCheckIn || new Date(user.lastCheckIn).toDateString() !== now.toDateString());
  const [showCheckIn, setShowCheckIn] = useState(needsCheckIn);

  useEffect(() => {
    if (!user) return;

    // Восполнение энергии при новом дне
    refreshEnergy();
  }, [user, refreshEnergy]);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      <div className="hidden md:flex">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <Header />
          <Outlet />
        </main>

        <div className="block md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <BottomNav />
        </div>
      </div>

      <MorningCheckInModal isOpen={showCheckIn} onClose={() => setShowCheckIn(false)} />
    </div>
  );
}