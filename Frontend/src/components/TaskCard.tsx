import { Calendar, User, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  deadline: string;
  assignedTo: string;
  status: 'To Do' | 'In Progress' | 'Completed';
  completedOn?: string;
  progress?: number;
  projectName?: string;
}

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
  index?: number;
}

export function TaskCard({ task, onClick, index = 0 }: TaskCardProps) {
  const priorityConfig = {
    High: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    Medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    Low: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  };

  const config = priorityConfig[task.priority];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      onClick={() => onClick(task)}
      whileHover={{ y: -2 }}
      className="bg-white rounded-lg p-4 border border-slate-200 hover:border-slate-300 transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-slate-900 mb-1">{task.title}</h4>
          {task.projectName && (
            <p className="text-xs text-slate-500">{task.projectName}</p>
          )}
        </div>
        {task.status === 'Completed' && (
          <div className="w-5 h-5 bg-green-100 rounded flex items-center justify-center flex-shrink-0 ml-2">
            <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.text} border ${config.border}`}>
            {task.priority}
          </span>
        </div>

        {task.status === 'In Progress' && task.progress !== undefined && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-slate-500 font-medium">Progress</span>
              <span className="text-xs text-blue-600 font-semibold">{task.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${task.progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-blue-600 rounded-full"
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{task.status === 'Completed' && task.completedOn ? task.completedOn : task.deadline}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>{task.assignedTo}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
