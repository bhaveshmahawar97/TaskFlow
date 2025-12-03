import { useState } from 'react';
import { AuthPage } from './components/auth/AuthPage';
import { TopNavbar } from './components/corporate/TopNavbar';
import { AdminSidebar } from './components/corporate/AdminSidebar';
import { EmployeeSidebar } from './components/corporate/EmployeeSidebar';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ReportsPage } from './components/admin/ReportsPage';
import { EmployeeDashboard } from './components/employee/EmployeeDashboard';
import { TaskDetailModal } from './components/TaskDetailModal';
import { User, Task, Employee } from './types';

// Mock Data
const mockEmployees: Employee[] = [
  { id: '1', name: 'Priya Sharma', email: 'priya@company.in', department: 'Engineering', tasksCompleted: 45, tasksActive: 3, performanceScore: 96 },
  { id: '2', name: 'Arjun Mehta', email: 'arjun@company.in', department: 'Engineering', tasksCompleted: 42, tasksActive: 5, performanceScore: 94 },
  { id: '3', name: 'Sneha Patel', email: 'sneha@company.in', department: 'Design', tasksCompleted: 38, tasksActive: 2, performanceScore: 92 },
  { id: '4', name: 'Rahul Kumar', email: 'rahul@company.in', department: 'Marketing', tasksCompleted: 35, tasksActive: 4, performanceScore: 90 },
  { id: '5', name: 'Ananya Singh', email: 'ananya@company.in', department: 'Sales', tasksCompleted: 32, tasksActive: 3, performanceScore: 88 },
];

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Design New Dashboard UI',
    description: 'Create modern dashboard interface with improved UX and responsive design for mobile and desktop platforms',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Priya Sharma',
    assignedToEmail: 'priya@company.in',
    deadline: '2025-02-15',
    createdAt: '2025-01-28',
  },
  {
    id: '2',
    title: 'API Integration for Payment Module',
    description: 'Integrate Razorpay payment gateway with proper error handling and transaction logging',
    status: 'Pending',
    priority: 'High',
    assignedTo: 'Arjun Mehta',
    assignedToEmail: 'arjun@company.in',
    deadline: '2025-02-20',
    createdAt: '2025-01-29',
  },
  {
    id: '3',
    title: 'Mobile App Testing',
    description: 'Complete end-to-end testing of mobile application on iOS and Android devices',
    status: 'Pending',
    priority: 'Medium',
    assignedTo: 'Sneha Patel',
    assignedToEmail: 'sneha@company.in',
    deadline: '2025-02-18',
    createdAt: '2025-01-27',
  },
  {
    id: '4',
    title: 'SEO Optimization',
    description: 'Implement SEO best practices including meta tags, schema markup, and performance improvements',
    status: 'Completed',
    priority: 'Low',
    assignedTo: 'Rahul Kumar',
    assignedToEmail: 'rahul@company.in',
    deadline: '2025-02-05',
    createdAt: '2025-01-20',
    completedAt: '2025-02-04',
  },
  {
    id: '5',
    title: 'Client Presentation Preparation',
    description: 'Prepare comprehensive presentation deck for Q1 review meeting with stakeholders',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Ananya Singh',
    assignedToEmail: 'ananya@company.in',
    deadline: '2025-02-12',
    createdAt: '2025-01-25',
  },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleLogin = (email: string, password: string, role: 'Admin' | 'Employee') => {
    // Mock authentication
    const user: User = {
      id: role === 'Admin' ? 'admin-1' : 'emp-2',
      name: role === 'Admin' ? 'Admin User' : 'Arjun Mehta',
      email: email,
      role: role,
      department: role === 'Admin' ? undefined : 'Engineering',
    };
    setCurrentUser(user);
    setIsLoggedIn(true);
    setActiveTab(role === 'Admin' ? 'dashboard' : 'my-tasks');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const handleCreateTask = (newTask: Omit<Task, 'id' | 'createdAt'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks([...tasks, task]);
  };

  const handleUpdateStatus = (taskId: string, status: 'Pending' | 'In Progress' | 'Completed') => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status, 
            completedAt: status === 'Completed' ? new Date().toISOString().split('T')[0] : undefined 
          }
        : task
    ));
    setSelectedTask(null);
  };

  if (!isLoggedIn || !currentUser) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const isAdmin = currentUser.role === 'Admin';
  const userTasks = isAdmin ? tasks : tasks.filter(t => t.assignedToEmail === currentUser.email);

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavbar user={currentUser} onLogout={handleLogout} />
      
      <div className="flex">
        {isAdmin ? (
          <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        ) : (
          <EmployeeSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        )}
        
        <main className="flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 73px)' }}>
          {isAdmin ? (
            <>
              {activeTab === 'dashboard' && (
                <AdminDashboard
                  tasks={tasks}
                  employees={mockEmployees}
                  onCreateTask={handleCreateTask}
                  onTaskClick={setSelectedTask}
                />
              )}
              {activeTab === 'employees' && (
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">Employee Management</h1>
                  <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="text-left px-6 py-3 text-xs font-bold text-gray-700 uppercase tracking-wider">Employee</th>
                          <th className="text-left px-6 py-3 text-xs font-bold text-gray-700 uppercase tracking-wider">Department</th>
                          <th className="text-left px-6 py-3 text-xs font-bold text-gray-700 uppercase tracking-wider">Active Tasks</th>
                          <th className="text-left px-6 py-3 text-xs font-bold text-gray-700 uppercase tracking-wider">Completed</th>
                          <th className="text-left px-6 py-3 text-xs font-bold text-gray-700 uppercase tracking-wider">Performance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {mockEmployees.map(emp => (
                          <tr key={emp.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <p className="text-sm font-semibold text-gray-900">{emp.name}</p>
                              <p className="text-xs text-gray-500">{emp.email}</p>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-700">{emp.department}</td>
                            <td className="px-6 py-4 text-sm font-semibold text-blue-600">{emp.tasksActive}</td>
                            <td className="px-6 py-4 text-sm font-semibold text-emerald-600">{emp.tasksCompleted}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-emerald-600 rounded-full" 
                                    style={{ width: `${emp.performanceScore}%` }}
                                  />
                                </div>
                                <span className="text-sm font-semibold text-gray-900 w-10">{emp.performanceScore}%</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {activeTab === 'tasks' && (
                <AdminDashboard
                  tasks={tasks}
                  employees={mockEmployees}
                  onCreateTask={handleCreateTask}
                  onTaskClick={setSelectedTask}
                />
              )}
              {activeTab === 'reports' && (
                <ReportsPage tasks={tasks} employees={mockEmployees} />
              )}
              {activeTab === 'settings' && (
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
                  <p className="text-gray-600 mb-6">Manage system configuration and preferences</p>
                  <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                    <p className="text-gray-600">Settings panel coming soon...</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {activeTab === 'my-tasks' && (
                <EmployeeDashboard tasks={userTasks} onTaskClick={setSelectedTask} />
              )}
              {activeTab === 'completed' && (
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">Completed Tasks</h1>
                  <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                    <div className="space-y-4">
                      {userTasks.filter(t => t.status === 'Completed').map(task => (
                        <div
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className="p-4 rounded-lg border border-gray-200 hover:border-emerald-600 hover:shadow-md transition-all cursor-pointer"
                        >
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">{task.title}</h4>
                          <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Completed: {task.completedAt}</span>
                            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded">✓ Done</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'profile' && (
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
                  <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                    <div className="flex items-center gap-6 mb-6">
                      <div className="w-20 h-20 bg-blue-900 rounded-lg flex items-center justify-center">
                        <span className="text-white text-2xl font-bold">
                          {currentUser.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
                        <p className="text-gray-600">{currentUser.email}</p>
                        <p className="text-sm text-gray-500 mt-1">{currentUser.department}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-900">{userTasks.length}</p>
                        <p className="text-sm text-gray-600">Total Tasks</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-emerald-600">{userTasks.filter(t => t.status === 'Completed').length}</p>
                        <p className="text-sm text-gray-600">Completed</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{userTasks.filter(t => t.status === 'In Progress').length}</p>
                        <p className="text-sm text-gray-600">In Progress</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdateStatus={handleUpdateStatus}
          isEmployee={!isAdmin}
        />
      )}
    </div>
  );
}
