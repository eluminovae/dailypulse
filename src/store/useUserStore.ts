import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Theme } from '../types';
import { getSystemTheme } from '../utils/theme';
import { applyTheme } from '../utils/applyTheme';

const mockUser: User = {
  id: 'user-1',
  name: 'Alice',
  email: 'alice@example.com',
  theme: 'light',
  isLoggedIn: true,
  xp: 0,
  coins: 0,
  energy: 100,
  lastEnergyRefresh: new Date().toISOString(),
  lastCheckIn: null,
};

/**
 * Хранится массив users[] как задел под мультиаккаунтность.
 * Сейчас UI читает только users[0] — единичный активный пользователь.
 * Все мутаторы применяются ко всем элементам массива.
 */
interface UserStore {
  users: User[];
  signIn: (name: string, email: string, theme?: Theme) => void;
  changeName: (id: string, newName: string) => void;
  toggleTheme: (id: string) => void;
  addXp: (xp: number) => void;
  removeXp: (xp: number) => void;
  addCoins: (coins: number) => void;
  removeCoins: (coins: number) => void;
  spendEnergy: (energy: number) => void;
  refundEnergy: (energy: number) => void;
  refreshEnergy: () => void;
  updateUser: (id: string, updates: Partial<Omit<User, 'id'>>) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      users: [mockUser],

      signIn: (name, email, theme = getSystemTheme()) =>
        set((state) => {
          const newUser: User = {
            id: crypto.randomUUID(),
            name,
            email,
            theme,
            isLoggedIn: true,
            xp: 0,
            coins: 0,
            energy: 100,
            lastEnergyRefresh: new Date().toISOString(),
            lastCheckIn: null,
          };
          applyTheme(theme);
          return { users: [...state.users, newUser] };
        }),

      changeName: (id, newName) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, name: newName } : user
          ),
        })),

      toggleTheme: (id) =>
        set((state) => {
          const currentUser = state.users.find((user) => user.id === id);
          if (!currentUser) return {};
          const nextTheme: Theme = currentUser.theme === 'dark' ? 'light' : 'dark';
          applyTheme(nextTheme);
          return {
            users: state.users.map((user) =>
              user.id === id ? { ...user, theme: nextTheme } : user
            ),
          };
        }),

      addXp: (xp) =>
        set((state) => ({
          users: state.users.map((user) => ({ ...user, xp: user.xp + xp })),
        })),

      removeXp: (xp) =>
        set((state) => ({
          users: state.users.map((user) => ({ ...user, xp: Math.max(0, user.xp - xp) })),
        })),

      addCoins: (coins) =>
        set((state) => ({
          users: state.users.map((user) => ({ ...user, coins: user.coins + coins })),
        })),

      removeCoins: (coins) =>
        set((state) => ({
          users: state.users.map((user) => ({ ...user, coins: Math.max(0, user.coins - coins) })),
        })),

      spendEnergy: (energy) =>
        set((state) => ({
          users: state.users.map((user) => ({
            ...user,
            energy: Math.max(0, user.energy - energy),
          })),
        })),

      refundEnergy: (energy) =>
        set((state) => ({
          users: state.users.map((user) => ({
            ...user,
            energy: Math.min(100, user.energy + energy),
          })),
        })),

      refreshEnergy: () =>
        set((state) => {
          const now = new Date();
          const today = now.toDateString();
          return {
            users: state.users.map((user) => {
              const lastRefresh = new Date(user.lastEnergyRefresh);
              if (lastRefresh.toDateString() !== today) {
                return { ...user, energy: 100, lastEnergyRefresh: now.toISOString() };
              }
              return user;
            }),
          };
        }),

      updateUser: (id, updates) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, ...updates } : user
          ),
        })),
    }),
    { name: 'dailypulse-user' }
  )
);