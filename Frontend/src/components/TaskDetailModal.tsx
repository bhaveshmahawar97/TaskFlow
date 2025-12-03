import { X, Calendar, User, AlertCircle, Clock, MessageSquare } from 'lucide-react';
import { Task } from '../types';
import { useState } from 'react';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
  onUpdateStatus: (taskId: string, status: 'Pending' | 'In Progress' | 'Completed') => void;
  isEmployee?: boolean;
}

export function TaskDetailModal({ task, onClose, onUpdateStatus, isEmployee = false }: TaskDetailModalProps) {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<string[]>(task.notes || []);

  const handleAddNote = () => {
    if (note.trim()) {
      setNotes([...notes, note]);
      setNote('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'In Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'Completed';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6"
      style={{ animation: 'fadeIn 0.2s ease-out' }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
        style={{ animation: 'slideUp 0.3s ease-out' }}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-900 to-blue-800 rounded-t-lg">
          <h2 className="text-xl font-bold text-white">Task Details</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Title & Status */}
          <div>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-900 flex-1 pr-4">{task.title}</h3>
              <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border flex-shrink-0 ${getStatusColor(task.status)}`}>
                {task.status}
              </span>
            </div>
            <span className={`inline-flex px-3 py-1 rounded-lg text-xs font-semibold border ${getPriorityColor(task.priority)}`}>
              {task.priority} Priority
            </span>
          </div>

          {/* Description */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description</p>
            <p className="text-sm text-gray-700 leading-relaxed">{task.description}</p>
          </div>

          {/* Task Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-blue-700" />
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wider">Assigned To</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">{task.assignedTo}</p>
              {task.assignedToEmail && (
                <p className="text-xs text-gray-600 mt-1">{task.assignedToEmail}</p>
              )}
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-gray-600" />
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">Deadline</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">{task.deadline}</p>
              {isOverdue && (
                <div className="flex items-center gap-1 mt-1 text-red-600">
                  <AlertCircle className="w-3 h-3" />
                  <span className="text-xs font-semibold">Overdue</span>
                </div>
              )}
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wider">Created</p>
              </div>
              <p className="text-sm font-semibold text-gray-900">{task.createdAt}</p>
            </div>

            {task.completedAt && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Completed</p>
                </div>
                <p className="text-sm font-semibold text-gray-900">{task.completedAt}</p>
              </div>
            )}
          </div>

          {/* Status Update Buttons */}
          {isEmployee && task.status !== 'Completed' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-3">Update Status</p>
              <div className="flex gap-3">
                {task.status !== 'In Progress' && (
                  <button
                    onClick={() => onUpdateStatus(task.id, 'In Progress')}
                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
                  >
                    Start Progress
                  </button>
                )}
                <button
                  onClick={() => onUpdateStatus(task.id, 'Completed')}
                  className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-semibold"
                >
                  Mark Complete
                </button>
              </div>
            </div>
          )}

          {/* Notes Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <h4 className="text-base font-bold text-gray-900">Notes & Comments</h4>
            </div>
            
            {notes.length > 0 && (
              <div className="space-y-3 mb-4">
                {notes.map((n, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <p className="text-sm text-gray-700">{n}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddNote()}
                placeholder="Add a note..."
                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent text-sm"
              />
              <button
                onClick={handleAddNote}
                className="px-6 py-2.5 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors text-sm font-semibold"
              >
                Add Note
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-sm font-semibold"
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
