import React from 'react';
import { TrendingUp, Target, Calendar } from 'lucide-react';

interface ProgressCardProps {
  stats: {
    totalTasks: number;
    completedToday: number;
    todayTasks: number;
    completedTodayTasks: number;
    todayProgress: number;
  };
}

const ProgressCard: React.FC<ProgressCardProps> = ({ stats }) => {
  const CircularProgress = ({ percentage }: { percentage: number }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative w-20 h-20">
        <svg className="transform -rotate-90 w-20 h-20">
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-blue-500 transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Today's Progress
        </h3>
        <TrendingUp className="w-5 h-5 text-blue-500" />
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-green-500" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.completedTodayTasks}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Today</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.todayTasks}
              </p>
            </div>
          </div>
        </div>
        <CircularProgress percentage={stats.todayProgress} />
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">All Tasks</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white">
            {stats.totalTasks}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completed Today</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400">
            {stats.completedToday}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;