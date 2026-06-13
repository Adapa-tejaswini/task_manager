'use client';
import TaskForm from '@/components/TaskForm';
import TaskItem from '@/components/TaskItem';
import FilterTabs from '@/components/FilterTabs';
import { useTaskStore } from '@/store/useTaskStore';

export default function Home() {
  const { tasks, activeFilter } = useTaskStore();

  const filtered = tasks.filter((t) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Done') return t.done;
    return !t.done;
  });

  return (
    <main className="max-w-xl mx-auto p-6 my-8 bg-white rounded-lg shadow text-gray-900">
      <h1 className="text-2xl font-bold mb-4">Mini Task Manager</h1>
      <TaskForm />
      <FilterTabs />
      <div>
        {filtered.length === 0 ? (
          <p className="text-gray-500">No tasks found.</p>
        ) : (
          filtered.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </div>
    </main>
  );
}