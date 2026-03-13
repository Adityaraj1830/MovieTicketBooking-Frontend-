import React from 'react';
import { Calendar, Plus, FolderOpen, User } from 'lucide-react';
import { TaskFilter } from '../types/task';

interface MobileNavProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  onAddTask: () => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ filter, onFilterChange, onAddTask }) => {
  const navItems = [
    { id: 'today', label: 'Today', icon: Calendar },
    { id: 'all', label: 'All', icon: FolderOpen },
    { id: 'add', label: 'Add', icon: Plus },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const handleNavClick = (id: string) => {
    if (id === 'add') {
      onAddTask();
    } else if (id === 'profile') {
      // Handle profile action
    } else {
      onFilterChange({ ...filter, section: id as TaskFilter['section'] });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2 lg:hidden z-40">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-xl transition-all duration-200 ${
              (filter.section === item.id || (item.id === 'add'))
                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            <item.icon className={`w-5 h-5 ${
              item.id === 'add' ? 'bg-blue-600 text-white p-1 rounded-full w-6 h-6' : ''
            }`} />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;