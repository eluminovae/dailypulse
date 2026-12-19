import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from '../store/useTaskStore';

const resetStore = () => useTaskStore.setState({ tasks: [] });

const makeTask = (type: 'main' | 'side' = 'side', status: 'active' | 'done' = 'active') => ({
  title: 'Test task',
  type,
  difficulty: 'easy' as const,
  status,
});

describe('useTaskStore — лимиты активных задач', () => {
  beforeEach(() => resetStore());

  it('позволяет добавить не более 2 активных основных задач', () => {
    useTaskStore.getState().addTask(makeTask('main')); // 1
    useTaskStore.getState().addTask(makeTask('main')); // 2
    const res = useTaskStore.getState().addTask(makeTask('main')); // 3 -> должен отказать
    expect(res.success).toBe(false);
    expect(useTaskStore.getState().tasks.filter((t) => t.type === 'main' && t.status === 'active')).toHaveLength(2);
  });

  it('позволяет добавить не более 5 активных побочных задач', () => {
    for (let i = 0; i < 5; i++) {
      useTaskStore.getState().addTask(makeTask('side'));
    }
    const res = useTaskStore.getState().addTask(makeTask('side'));
    expect(res.success).toBe(false);
    expect(useTaskStore.getState().tasks.filter((t) => t.type === 'side' && t.status === 'active')).toHaveLength(5);
  });

  it('добавляет задачу если лимит не превышен', () => {
    const res = useTaskStore.getState().addTask(makeTask('main'));
    expect(res.success).toBe(true);
    expect(useTaskStore.getState().tasks).toHaveLength(1);
  });
});

describe('useTaskStore — toggleTaskStatus', () => {
  beforeEach(() => resetStore());

  it('переключает статус active <-> done', () => {
    const id = useTaskStore.getState().addTask(makeTask('side')) && useTaskStore.getState().tasks[0].id;
    useTaskStore.getState().toggleTaskStatus(id);
    expect(useTaskStore.getState().tasks[0].status).toBe('done');
    useTaskStore.getState().toggleTaskStatus(id);
    expect(useTaskStore.getState().tasks[0].status).toBe('active');
  });
});