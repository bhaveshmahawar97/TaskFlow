import { motion } from 'motion/react';
import { Users, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { Task } from './TaskCard';

interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: 'Active' | 'On Hold' | 'Completed';
  teamSize: number;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  tasks: Task[];
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      name: 'ShopKart E-commerce Platform',
      description: 'Complete e-commerce solution with payment integration, inventory management, and customer dashboard',
      progress: 75,
      status: 'Active',
      teamSize: 8,
      deadline: '28 Feb 2025',
      priority: 'High',
      tasks: [
        {
          id: 't1',
          title: 'Payment Gateway Integration',
          description: 'Integrate Razorpay payment gateway',
          priority: 'High',
          deadline: '12 Feb 2025',
          assignedTo: 'Rajesh Kumar',
          status: 'In Progress',
          progress: 65,
        },
        {
          id: 't2',
          title: 'Product Catalog API',
          description: 'Build RESTful API for product management',
          priority: 'High',
          deadline: '15 Feb 2025',
          assignedTo: 'Vikram Singh',
          status: 'In Progress',
          progress: 80,
        },
        {
          id: 't3',
          title: 'Shopping Cart UI',
          description: 'Design and implement shopping cart interface',
          priority: 'Medium',
          deadline: '10 Feb 2025',
          assignedTo: 'Priya Sharma',
          status: 'Completed',
          completedOn: '8 Feb 2025',
        },
      ],
    },
    {
      id: '2',
      name: 'MoneyFlow FinTech Application',
      description: 'Mobile banking application with UPI integration, bill payments, and investment tracking',
      progress: 60,
      status: 'Active',
      teamSize: 6,
      deadline: '15 Mar 2025',
      priority: 'High',
      tasks: [],
    },
    {
      id: '3',
      name: 'FoodHub Restaurant Platform',
      description: 'Restaurant management system with online ordering, table booking, and kitchen management',
      progress: 85,
      status: 'Active',
      teamSize: 5,
      deadline: '20 Feb 2025',
      priority: 'Medium',
      tasks: [],
    },
    {
      id: '4',
      name: 'TravelEase Booking System',
      description: 'Hotel and flight booking platform with itinerary management and travel recommendations',
      progress: 40,
      status: 'Active',
      teamSize: 7,
      deadline: '30 Mar 2025',
      priority: 'Medium',
      tasks: [],
    },
    {
      id: '5',
      name: 'Enterprise SaaS Dashboard',
      description: 'Multi-tenant SaaS application with user management, billing, and analytics',
      progress: 95,
      status: 'Completed',
      teamSize: 10,
      deadline: '31 Jan 2025',
      priority: 'High',
      tasks: [],
    },
    {
      id: '6',
      name: 'Marketing Website Redesign',
      description: 'Complete redesign of company marketing website with SEO optimization',
      progress: 30,
      status: 'On Hold',
      teamSize: 3,
      deadline: '15 Apr 2025',
      priority: 'Low',
      tasks: [],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-50 text-green-700 border-green-200';
      case 'On Hold': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Completed': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Projects</h1>
        <p className="text-slate-600">Manage and track all company projects</p>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: '6' },
          { label: 'Active Projects', value: '4' },
          { label: 'Completed', value: '1' },
          { label: 'On Hold', value: '1' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
            <p className="text-sm text-slate-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="border-b border-slate-200 p-4">
          <h3 className="text-base font-semibold text-slate-900">All Projects</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Project Name</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Progress</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Team</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Deadline</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {projects.map((project) => (
                <tr 
                  key={project.id}
                  onClick={() => setSelectedProject(project.id)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{project.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{project.description}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full transition-all" 
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-700 w-10 text-right">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{project.teamSize}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{project.deadline}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium ${
                      project.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-200' :
                      project.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {project.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProjectData && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg max-w-4xl w-full shadow-xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 mb-1">{selectedProjectData.name}</h2>
                  <p className="text-sm text-slate-600">{selectedProjectData.description}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Project Tasks ({selectedProjectData.tasks.length})
              </h3>
              {selectedProjectData.tasks.length > 0 ? (
                <div className="space-y-3">
                  {selectedProjectData.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-semibold text-slate-900">{task.title}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          task.status === 'Completed' ? 'bg-green-50 text-green-700 border border-green-200' :
                          task.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          'bg-slate-50 text-slate-700 border border-slate-200'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{task.description}</p>
                      {task.progress !== undefined && task.status === 'In Progress' && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs text-slate-500">Progress</span>
                            <span className="text-xs font-semibold text-blue-600">{task.progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-600 rounded-full"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <span>Assigned: {task.assignedTo}</span>
                        <span>Due: {task.deadline}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-500">No tasks assigned to this project yet</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
