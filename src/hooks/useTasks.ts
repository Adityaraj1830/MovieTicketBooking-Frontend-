import { useState, useEffect } from 'react';
import { Task, TaskFilter } from '../types/task';
import { isToday, isUpcoming } from '../utils/dateUtils';

const STORAGE_KEY = 'taskManager_tasks';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Complete project proposal',
    description: 'Finish the Q1 project proposal for the client meeting',
    completed: false,
    dueDate: new Date(),
    priority: 'high',
    tags: ['Work', 'Important'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: 'Weekly grocery shopping',
    description: 'Buy groceries for the week',
    completed: false,
    dueDate: new Date(Date.now() + 86400000), // Tomorrow
    priority: 'medium',
    tags: ['Personal'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    title: 'Review team presentations',
    description: 'Review and provide feedback on team presentations',
    completed: true,
    dueDate: new Date(Date.now() - 86400000), // Yesterday
    priority: 'low',
    tags: ['Work'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsedTasks = JSON.parse(saved);
      // Convert date strings back to Date objects
      return parsedTasks.map((task: any) => ({
        ...task,
        dueDate: task.dueDate ? new Date(task.dueDate) : null,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt)
      }));
    }
    return initialTasks;
  });

  const [filter, setFilter] = useState<TaskFilter>({
    section: 'today',
    tags: [],
    search: ''
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date() }
        : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    updateTask(id, { completed: !tasks.find(t => t.id === id)?.completed });
  };

  const getFilteredTasks = (): Task[] => {
    let filtered = tasks;

    // Filter by section
    switch (filter.section) {
      case 'today':
        filtered = filtered.filter(task => 
          task.dueDate && isToday(task.dueDate)
        );
        break;
      case 'upcoming':
        filtered = filtered.filter(task => 
          !task.completed && task.dueDate && isUpcoming(task.dueDate)
        );
        break;
      case 'completed':
        filtered = filtered.filter(task => task.completed);
        break;
      case 'all':
        // Show all tasks (both completed and incomplete)
        break;
    }

    // Filter by tags
    if (filter.tags.length > 0) {
      filtered = filtered.filter(task => 
        filter.tags.some(tag => task.tags.includes(tag))
      );
    }

    // Filter by priority
    if (filter.priority) {
      filtered = filtered.filter(task => task.priority === filter.priority);
    }

    // Filter by search
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(searchLower) ||
        task.description?.toLowerCase().includes(searchLower) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    return filtered;
  };

  const getAllTags = (): string[] => {
    const tagSet = new Set<string>();
    tasks.forEach(task => {
      task.tags.forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet);
  };

  const getTaskStats = () => {
    const totalTasks = tasks.length;
    const completedToday = tasks.filter(task => 
      task.completed && task.updatedAt && isToday(task.updatedAt)
    ).length;
    const todayTasks = tasks.filter(task => 
      task.dueDate && isToday(task.dueDate)
    ).length;
    const completedTodayTasks = tasks.filter(task => 
      task.completed && task.dueDate && isToday(task.dueDate)
    ).length;
    const totalCompletedTasks = tasks.filter(task => task.completed).length;

    return {
      totalTasks,
      completedToday,
      todayTasks,
      completedTodayTasks,
      totalCompletedTasks,
      todayProgress: todayTasks > 0 ? (completedTodayTasks / todayTasks) * 100 : 0
    };
  };

  return {
    tasks,
    filter,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    getFilteredTasks,
    getAllTags,
    getTaskStats
  };
};