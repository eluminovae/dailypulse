import { describe, it, expect, beforeEach } from 'vitest';
import { useUserStore } from '../store/useUserStore';

// Сброс стора к начальному состоянию перед каждым тестом
const resetStore = () => useUserStore.setState({ users: [] });

describe('useUserStore — статы пользователя', () => {
  beforeEach(() => {
    resetStore();
    useUserStore.getState().signIn('Tester', 'tester@example.com', 'light');
  });

  it('addXp прибавляет опыт', () => {
    useUserStore.getState().addXp(100);
    const user = useUserStore.getState().users[0];
    expect(user.xp).toBe(100);
  });

  it('removeXp вычитает опыт и не опускается ниже 0', () => {
    useUserStore.getState().addXp(50);
    useUserStore.getState().removeXp(80);
    expect(useUserStore.getState().users[0].xp).toBe(0);
  });

  it('addCoins и removeCoins корректно работают с монетами', () => {
    useUserStore.getState().addCoins(30);
    useUserStore.getState().removeCoins(10);
    const user = useUserStore.getState().users[0];
    expect(user.coins).toBe(20);
  });

  it('spendEnergy вычитает энергию и не опускается ниже 0', () => {
    useUserStore.getState().spendEnergy(120);
    expect(useUserStore.getState().users[0].energy).toBe(0);
  });

  it('refundEnergy возвращает энергию и не превышает 100', () => {
    useUserStore.getState().spendEnergy(50);
    useUserStore.getState().refundEnergy(120);
    expect(useUserStore.getState().users[0].energy).toBe(100);
  });
});

describe('useUserStore — refreshEnergy', () => {
  beforeEach(() => {
    resetStore();
    useUserStore.getState().signIn('Tester', 'tester@example.com', 'light');
  });

  it('обновляет энергию до 100 если день изменился', () => {
    useUserStore.getState().updateUser(useUserStore.getState().users[0].id, {
      energy: 30,
      lastEnergyRefresh: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    });
    useUserStore.getState().refreshEnergy();
    const user = useUserStore.getState().users[0];
    expect(user.energy).toBe(100);
    expect(new Date(user.lastEnergyRefresh).toDateString()).toBe(new Date().toDateString());
  });

  it('не трогает энергию если день не менялся', () => {
    useUserStore.getState().updateUser(useUserStore.getState().users[0].id, {
      energy: 40,
    });
    useUserStore.getState().refreshEnergy();
    expect(useUserStore.getState().users[0].energy).toBe(40);
  });
});