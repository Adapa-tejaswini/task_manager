'use client';
import { useState } from 'react';
import { useTaskStore } from '@/store/useTaskStore';
import { Priority } from '@/types/task';

export default function TaskForm() {
  const addTask = useTaskStore((s) => s.addTask);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Low');

  const handleAdd = () => {
    if (!title.trim()) return;
    addTask(title, priority);
    setTitle('');
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border p-2 flex-1 rounded"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className="border p-2 rounded"
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button
        className="bg-blue-600 text-white px-4 rounded"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
}