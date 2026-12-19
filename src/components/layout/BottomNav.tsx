import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  ListTodo, 
  Repeat, 
  User
} from "lucide-react";

// Массив навигации для мобильного меню
const mobileNavItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Habits", path: "/habits", icon: Repeat },
  { name: "Tasks", path: "/tasks", icon: ListTodo },
  { name: "Profile", path: "/profile", icon: User }
];

export default function BottomNav() {
  return (
    <nav className="flex items-center justify-around px-2 pt-2 pb-4 sm:pb-2 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      {mobileNavItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          // NavLink автоматически передает isActive, если мы находимся на этом роуте
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 w-16 h-12 transition-colors ${
              isActive
                ? "text-dp-neon-green dark:text-dp-neon-green" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`
          }
        >
          {({ isActive }) => (
            <>
              {/* Меняем толщину иконки и добавляем легкую анимацию увеличения при активности */}
              <item.icon 
                size={24} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={`transition-transform duration-200 ${isActive ? "scale-110" : "scale-100"}`}
              />
              <span className={`text-[10px] font-medium ${isActive ? "font-semibold" : ""}`}>
                {item.name}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}