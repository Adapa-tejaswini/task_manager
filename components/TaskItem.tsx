'use client';
import { useTaskStore } from '@/store/useTaskStore';
import { Task } from '@/types/task';

const priorityColors: Record<string, string> = {
  Low: 'bg-green-200 text-green-800',
  Medium: 'bg-yellow-200 text-yellow-800',
  High: 'bg-red-200 text-red-800',
};

export default function TaskItem({ task }: { task: Task }) {
  const toggleDone = useTaskStore((s) => s.toggleDone);

  return (
    <div className="flex items-center justify-between border border-gray-300 p-3 rounded mb-2 bg-white">
      <div className="flex items-center gap-2">
        <span
          className={
            task.done ? 'line-through text-gray-400' : 'text-gray-900'
          }
        >
          {task.title}
        </span>
        <span
          className={`text-xs px-2 py-1 rounded font-medium ${
            priorityColors[task.priority]
          }`}
        >
          {task.priority}
        </span>
      </div>
      <button
        onClick={() => toggleDone(task.id)}
        className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
      >
        {task.done ? 'Undo' : 'Done'}
      </button>
    </div>
  );
}