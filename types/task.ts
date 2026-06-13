export type Priority = 'Low' | 'Medium' | 'High';
export type Filter = 'All' | 'Pending' | 'Done';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  done: boolean;
}

export interface TaskState {
  tasks: Task[];
  activeFilter: Filter;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  setFilter: (filter: Filter) => void;
}