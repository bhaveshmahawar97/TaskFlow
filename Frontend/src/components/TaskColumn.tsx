import { Task, TaskCard } from './TaskCard';
import { motion } from 'motion/react';

interface TaskColumnProps {
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  color?: string;
}

export function TaskColumn({ title, tasks, onTaskClick, color = 'blue' }: TaskColumnProps) {
  const colorConfig = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    green: 'bg-green-50 border-green-200 text-green-700',
  };

  return (
    <div className="flex-1 min-w-[340px]">
      <div className="bg-slate-50 rounded-lg border border-slate-200 h-full">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{tasks.length} tasks</p>
            </div>
            <div className={`px-2.5 py-1 rounded border text-xs font-semibold ${colorConfig[color as keyof typeof colorConfig]}`}>
              {tasks.length}
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3 max-h-[calc(100vh-280px)] overflow-y-auto">
          {tasks.map((task, index) => (
            <TaskCard key={task.id} task={task} onClick={onTaskClick} index={index} />
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm text-slate-500">No tasks</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
