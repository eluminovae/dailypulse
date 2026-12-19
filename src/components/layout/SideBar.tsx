import { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  ListTodo, 
  Repeat, 
  BarChart3, 
  ChevronLeft, 
  ChevronRight,
  User,
  ShoppingBag,
  User2
} from "lucide-react";

// Пункты меню навигации
const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Tasks", path: "/tasks", icon: ListTodo },
  { name: "Habits", path: "/habits", icon: Repeat },
  { name: "Progress", path: "/stats", icon: BarChart3 },
  { name: "Shop", path: "/shop", icon: ShoppingBag },
  { name: "Profile", path: "/profile", icon: User2 },
];

// Данные пользователя (в дальнейшем можно получать из AuthContext / Redux / Zustand)
const currentUser = {
  name: "Alice Johnson",
  email: "alice.johnson@example.com",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", 
};

export default function SideBar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* 1. Шапка сайдбара (Логотип + Кнопка свернуть/развернуть) */}
      <div className="flex items-center justify-between p-4 h-16 border-b border-slate-200 dark:border-slate-800 shrink-0">
        {!isCollapsed && (
          <span className="text-xl text-dp-neon-green font-bold truncate">
            DailyPulse
          </span>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-1.5 rounded-lg hover:bg-dp-neon-green/5 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 ${
            isCollapsed ? "mx-auto" : ""
          }`}
          aria-label="Toggle Sidebar"
          title={isCollapsed ? "Развернуть меню" : "Свернуть меню"}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* 2. Основное меню навигации */}
      <nav className="flex-1 py-4 flex flex-col gap-1 px-3 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={isCollapsed ? item.name : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-dp-neon-green dark:bg-indigo-500/10 text-white dark:text-indigo-400 font-medium"
                  : "text-slate-600 dark:text-slate-400 hover:bg-dp-neon-green/5 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
              } ${isCollapsed ? "justify-center" : ""}`
            }
          >
            <item.icon
              size={22}
              strokeWidth={2}
              className="shrink-0 transition-transform group-hover:scale-110"
            />
            {!isCollapsed && (
              <span className="truncate">{item.name}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* 3. Подвал сайдбара: Карточка профиля пользователя */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 shrink-0">
        <NavLink
          to="/profile"
          title={isCollapsed ? `${currentUser.name} (Личный кабинет)` : undefined}
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded-xl transition-all duration-200 group ${
              isActive
                ? "bg-indigo-50 dark:bg-indigo-500/10 text-dp-neon-green dark:text-indigo-400"
                : "hover:bg-dp-neon-green/5 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            } ${isCollapsed ? "justify-center" : ""}`
          }
        >
          {/* Аватар пользователя */}
          <div className="relative shrink-0">
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 group-hover:border-dp-neon-green transition-colors"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold">
                <User size={20} />
              </div>
            )}
            {/* Индикатор онлайн-статуса */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
          </div>

          {/* Имя и Почта (скрываются при сворачивании) */}
          {!isCollapsed && (
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-sm font-semibold truncate group-hover:text-dp-neon-green dark:group-hover:text-indigo-400 transition-colors">
                {currentUser.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Account
              </span>
            </div>
          )}
        </NavLink>
      </div>
    </aside>
  );
}