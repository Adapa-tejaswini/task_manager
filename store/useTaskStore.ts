import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TaskState } from '@/types/task';

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'All',
      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: Date.now().toString() + Math.random().toString(),
              title,
              priority,
              done: false,
            },
          ],
        })),
      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t
          ),
        })),
      setFilter: (filter) => set({ activeFilter: filter }),
    }),
    { name: 'task-storage' }
  )
);