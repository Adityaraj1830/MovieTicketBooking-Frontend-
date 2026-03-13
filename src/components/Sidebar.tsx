import React from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  FolderOpen, 
  Tag, 
  Settings,
  X
} from 'lucide-react';
import { TaskFilter } from '../types/task';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  taskStats: {
    totalTasks: number;
    completedToday: number;
    todayTasks: number;
    completedTodayTasks: number;
    totalCompletedTasks: number;
  };
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  filter, 
  onFilterChange,
  taskStats 
}) => {
  const menuItems = [
    { 
      id: 'today', 
      label: 'Today', 
      icon: Calendar, 
      count: taskStats.todayTasks,
      color: 'text-blue-600 dark:text-blue-400' 
    },
    { 
      id: 'upcoming', 
      label: 'Upcoming', 
      icon: Clock, 
      count: taskStats.totalTasks - taskStats.todayTasks + taskStats.completedTodayTasks,
      color: 'text-orange-600 dark:text-orange-400' 
    },
    { 
      id: 'completed', 
      label: 'Completed', 
      icon: CheckCircle, 
      count: taskStats.totalCompletedTasks,
      color: 'text-green-600 dark:text-green-400' 
    },
    { 
      id: 'all', 
      label: 'All Tasks', 
      icon: FolderOpen, 
      count: taskStats.totalTasks,
      color: 'text-purple-600 dark:text-purple-400' 
    }
  ];

  const handleSectionClick = (section: TaskFilter['section']) => {
    onFilterChange({ ...filter, section });
    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-72 bg-white dark:bg-gray-800 
        border-r border-gray-200 dark:border-gray-700 z-50 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-0
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              FocusFlow
            </h1>
            <button 
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleSectionClick(item.id as TaskFilter['section'])}
                    className={`
                      w-full flex items-center justify-between p-3 rounded-xl
                      transition-all duration-200 group
                      ${filter.section === item.id 
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className={`w-5 h-5 ${
                        filter.section === item.id ? item.color : 'text-gray-500'
                      }`} />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {item.count > 0 && (
                      <span className={`
                        px-2 py-1 text-xs rounded-full
                        ${filter.section === item.id 
                          ? 'bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }
                      `}>
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Secondary Navigation */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <ul className="space-y-2">
                <li>
                  <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300 transition-all duration-200">
                    <Tag className="w-5 h-5 text-gray-500" />
                    <span className="font-medium">Labels</span>
                  </button>
                </li>
                <li>
                  <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300 transition-all duration-200">
                    <Settings className="w-5 h-5 text-gray-500" />
                    <span className="font-medium">Settings</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;