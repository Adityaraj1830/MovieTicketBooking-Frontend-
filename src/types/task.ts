export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TaskFilter {
  section: 'today' | 'upcoming' | 'completed' | 'all';
  tags: string[];
  priority?: 'low' | 'medium' | 'high';
  search: string;
}

export interface AppState {
  tasks: Task[];
  filter: TaskFilter;
  selectedTask: Task | null;
  isModalOpen: boolean;
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
}