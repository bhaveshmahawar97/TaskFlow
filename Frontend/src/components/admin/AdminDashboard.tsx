import { Users, CheckSquare, CheckCircle2, Clock } from 'lucide-react';
import { Task, Employee } from '../../types';
import { TaskAssignmentPanel } from './TaskAssignmentPanel';
import { TaskTable } from './TaskTable';

interface AdminDashboardProps {
  tasks: Task[];
  employees: Employee[];
  onCreateTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  onTaskClick: (task: Task) => void;
}

export function AdminDashboard({ tasks, employees, onCreateTask, onTaskClick }: AdminDashboardProps) {
  const activeTasks = tasks.filter(t => t.status !== 'Completed').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const upcomingDeadlines = tasks.filter(t => {
    const deadline = new Date(t.deadline);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0 && t.status !== 'Completed';
  }).length;

  const kpis = [
    {
      label: 'Total Employees',
      value: employees.length.toString(),
      icon: Users,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-900',
      borderColor: 'border-blue-200',
    },
    {
      label: 'Active Tasks',
      value: activeTasks.toString(),
      icon: CheckSquare,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      borderColor: 'border-emerald-200',
    },
    {
      label: 'Completed Tasks',
      value: completedTasks.toString(),
      icon: CheckCircle2,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      borderColor: 'border-green-200',
    },
    {
      label: 'Upcoming Deadlines',
      value: upcomingDeadlines.toString(),
      icon: Clock,
      color: 'amber',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-amber-200',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage employees, assign tasks, and monitor progress</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className={`bg-white rounded-lg p-6 border ${kpi.borderColor} shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${kpi.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${kpi.iconColor}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{kpi.value}</p>
              <p className="text-sm text-gray-600">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Task Assignment Panel */}
      <TaskAssignmentPanel employees={employees} onCreateTask={onCreateTask} />

      {/* Task Table */}
      <TaskTable tasks={tasks} onTaskClick={onTaskClick} />
    </div>
  );
}
