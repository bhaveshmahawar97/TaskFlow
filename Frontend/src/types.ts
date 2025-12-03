export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Employee';
  department?: string;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
  assignedTo: string;
  assignedToEmail?: string;
  deadline: string;
  createdAt: string;
  completedAt?: string;
  notes?: string[];
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  tasksCompleted: number;
  tasksActive: number;
  performanceScore: number;
}
