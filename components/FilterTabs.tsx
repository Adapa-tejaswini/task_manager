'use client';
import { useTaskStore } from '@/store/useTaskStore';
import { Filter } from '@/types/task';

const filters: Filter[] = ['All', 'Pending', 'Done'];

export default function FilterTabs() {
  const { activeFilter, setFilter } = useTaskStore();

  return (
    <div className="flex gap-2 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`px-3 py-1 rounded ${
            activeFilter === f ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}