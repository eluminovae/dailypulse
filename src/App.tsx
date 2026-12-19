import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './features/dashboard/DashboardPage';
import HabitsListPage from './features/habits/HabitsListPage';
import TasksBoardPage from './features/tasks/TasksBoardPage';
import ShopPage from './features/shop/ShopPage';
import ProfilePage from './features/profile/ProfilePage';
import StatsPage from './features/stats/StatsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/habits" element={<HabitsListPage />} />
          <Route path="/tasks" element={<TasksBoardPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;