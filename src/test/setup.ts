import '@testing-library/jest-dom';

// jsdom по умолчанию не даёт persist-мидлваре доступ к localStorage
// (выбрасывает SecurityError/недоступен), из-за чего zustand persist
// печатает шумные предупреждения. Заглушаем его простым in-memory объектом.
const store = new Map<string, string>();
const localStorageMock: Storage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => {
    store.set(key, value);
  },
  removeItem: (key: string) => {
    store.delete(key);
  },
  clear: () => store.clear(),
  key: (index: number) => Array.from(store.keys())[index] ?? null,
  get length() {
    return store.size;
  },
};

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock, writable: true });