import { CheckSquare, Clock, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { Task } from '../../types';
import { TaskList } from './TaskList';
import { Calendar } from './Calendar';

interface EmployeeDashboardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function EmployeeDashboard({ tasks, onTaskClick }: EmployeeDashboardProps) {
  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
  const completedTasks = tasks.filter(t => t.status === 'Completed');
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;

  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks.toString(),
      icon: CheckSquare,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-900',
      borderColor: 'border-blue-200',
    },
    {
      label: 'In Progress',
      value: inProgressTasks.length.toString(),
      icon: Clock,
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-200',
    },
    {
      label: 'Completed',
      value: completedTasks.length.toString(),
      icon: TrendingUp,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      borderColor: 'border-emerald-200',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Dashboard</h1>
        <p className="text-gray-600">Track your tasks and manage your workload</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`bg-white rounded-lg p-6 border ${stat.borderColor} shadow-sm`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-gray-900">Overall Progress</h3>
            <p className="text-sm text-gray-600 mt-1">Task completion rate</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-emerald-600">{completionPercentage}%</p>
          </div>
        </div>
        <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-1000"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-500">Pending</p>
            <p className="text-base font-bold text-amber-600">{pendingTasks.length}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">In Progress</p>
            <p className="text-base font-bold text-blue-600">{inProgressTasks.length}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Completed</p>
            <p className="text-base font-bold text-emerald-600">{completedTasks.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Lists */}
        <div className="lg:col-span-2 space-y-6">
          <TaskList
            title="Pending Tasks"
            tasks={pendingTasks}
            onTaskClick={onTaskClick}
            emptyMessage="No pending tasks"
          />
          <TaskList
            title="In Progress"
            tasks={inProgressTasks}
            onTaskClick={onTaskClick}
            emptyMessage="No tasks in progress"
          />
        </div>

        {/* Calendar */}
        <div className="lg:col-span-1">
          <Calendar tasks={tasks} />
        </div>
      </div>
    </div>
  );
}
