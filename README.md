# DailyPulse

Геймифицированный трекер привычек и задач: отмечайте выполнение, копите XP, монеты и энергию, следите за сериями и прогрессом. Desktop-first веб-приложение с адаптивной мобильной версией.

> Язык интерфейса — английский, комментарии в коде — на русском.

## Стек технологий

- **React 19** + **TypeScript ~6** + **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Zustand 5** с middleware `persist` — состояние приложения в `localStorage`
- **React Router 7** — маршрутизация
- **date-fns** — работа с датами
- **lucide-react** — иконки
- **framer-motion**, **recharts**, **@dnd-kit** — анимации и визуализация (в зависимостях)
- **Vitest 4** + **@testing-library/react** + **jsdom** — тесты

## Возможности

### Habits Board (`/habits`)
- Карточки привычек: иконка, цвет, название, серия (streak), награда XP/монеты и стоимость энергии.
- **Кольцо прогресса** на карточке — процент выполнения за текущий месяц.
- **Monthly Tracker** — таблица «привычка × дни месяца»: клик по клетке отмечает/снимает выполнение за конкретный день. Навигация по месяцам (`‹ месяц ›`) и кнопка **Today**; будущие даты заблокированы, скроллбар скрыт с градиент-тенью справа.
- **Milestones** — бейджи за серии 7 / 21 / 66 дней + лучший результат (`Best: N`).
- **Last 16 weeks** — хитмапа активности за последние 16 недель по всем привычкам сразу (интенсивность = доля выполненных среди запланированных за день).
- Фильтры **All / Today / Tomorrow** по расписанию частоты.
- Создание привычки (`CreateHabitModal`): 16 иконок, 8 цветов, частота (daily / weekly / interval / flexible), правило завершения (бессрочно / до даты / до количества выполнений).
- Отметка дня в трекере **за сегодня** начисляет/возвращает награды; прошлые даты — только история без ресурсов.
- Адаптивная мобильная версия (`HabitListMobile`) — те же секции: карточки, трекер, милстоуны, хитмапа.

### Dashboard (`/`)
- Desktop и mobile раскладки: лента привычек «Dailies», активные задачи «Active Quests», карточки метрик (серии, активные задачи, лучшая привычка).
- **Morning Check-in** — утренняя модалка: выбор самочувствия задаёт энергию на день (100 / 80 / 50).
- Восстановление энергии раз в сутки (`refreshEnergy`).

### Tasks (`/tasks`)
- Задачи двух типов: **main** и **side** с лимитами активных (2 основных, 5 побочных).
- Сложность **micro / easy / medium / hard** и соответствующая награда XP/монеты/энергия.
- Переключение выполнения, добавление (`AddTaskModal`) и удаление.

### Геймификация
- **XP и уровни**: порог первого уровня 1000 XP, множитель 1.2 на каждый следующий уровень (`useMetrics`).
- **Монеты** и **энергия** (тратится при выполнении, возвращается при отмене; сбрасывается до 100 в новый день).
- Магазин (`/shop`), профиль (`/profile`) и статистика (`/stats`) — заготовки страниц (заглушки).

### Тёмная тема
- Переключение светлой/тёмной темы в профиле; определение системной темы (`prefers-color-scheme`) и применение класса `dark` на `<html>`.

## Маршруты

| Путь | Страница |
|------|----------|
| `/` | Dashboard |
| `/habits` | Habits Board |
| `/tasks` | Tasks Board |
| `/shop` | Shop |
| `/profile` | Profile |
| `/stats` | Stats |

## Структура проекта

```
src/
├── components/
│   ├── layout/      MainLayout, SideBar, Header, BottomNav
│   └── ui/          Button, HabitCard, TaskCard, TaskItem, TaskSection,
│                    MetricsCard, AddButton, MorningCheckInModal
├── features/
│   ├── dashboard/   DashboardPage, DashboardDesktop, DashboardMobile
│   ├── habits/      HabitsListPage, HabitListDesktop/Mobile, MonthlyTracker,
│   │                MilestonesCard, Last16WeeksCard, CreateHabitModal
│   ├── tasks/       TasksBoardPage, TasksBoard, AddTaskModal
│   ├── shop/        ShopPage
│   ├── profile/     ProfilePage
│   └── stats/       StatsPage
├── hooks/           useHabits, useTasks, useMetrics
├── store/           useHabitStore, useTaskStore, useUserStore (Zustand + persist)
├── mocks/           habits.ts, tasks.ts
├── utils/           dates.ts, habits.ts, colorStyles.ts, iconMap.ts,
│                    applyTheme.ts, theme.ts
├── test/            setup.ts (jsdom + jest-dom + заглушка localStorage)
├── types.ts
├── App.tsx
└── main.tsx
```

### Модель данных привычки

- `completedDates: Record<string, true>` — карта выполненных дат, ключ `'YYYY-MM-DD'`; источник правды о выполнении.
- `streak`, `completedCount`, `lastCompletedDate` — производные поля, пересчитываются в `useHabitStore` при каждой записи даты.
- Частота `HabitFrequency`: `daily` | `weekly` (по дням недели) | `interval` (каждые N дней) | `flexible` (N раз в неделю).
- Правило завершения `HabitEndRule`: `none` | `date` | `count`.
- Пользователь хранится в массиве `users[]` (UI читает `users[0]`; массив — задел под мультиаккаунтность).

### Персистентность

Ключи в `localStorage` (zustand persist):
- `dailypulse-habits` — привычки;
- `dailypulse-tasks` — задачи;
- `dailypulse-user` — пользователь и его ресурсы.

При первом запуске (когда в `localStorage` пусто) подставляются моки из `src/mocks/` — с историей привычек за 16 недель.

## Скрипты

```bash
npm install        # установка зависимостей
npm run dev        # запуск dev-сервера Vite
npm run build      # проверка типов (tsc -b) и продакшен-сборка
npm run preview    # предпросмотр собранной версии
npm run lint       # ESLint по всему проекту
npm run test       # Vitest в watch-режиме
npm run test:run   # однократный прогон всех тестов
```

## Тестирование

Тесты лежат рядом с кодом (`*.test.ts`), окружение — `jsdom`:

- `utils/habits.test.ts` — расписание привычек, процент выполнения, вехи, хитмапа;
- `utils/dates.ts` + `useHabitStore.test.ts` — серии, отметка дат, пересчёт производных полей;
- `useUserStore.test.ts` — начисление/списание XP, монет, энергии, дневное обновление энергии;
- `useTaskStore.test.ts` — лимиты активных задач, переключение статусов;
- `useMetrics.test.ts` — расчёт метрик и уровней.

## Известные ограничения / планы

- Страницы `/shop`, `/profile`, `/stats` — заготовки; инсайты и сводки не реализованы.
- Нет UI для удаления/редактирования привычки (методы `removeHabit`/`updateHabit` в сторе готовы).
- Нет сортировки/группировки привычек, напоминаний по времени, единиц целей и экспорта.
- Данные хранятся только в `localStorage` конкретного браузера (без бэкенда и синхронизации).
