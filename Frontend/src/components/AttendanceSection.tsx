import { motion } from 'motion/react';
import { Download } from 'lucide-react';

export function AttendanceSection() {
  const attendanceData = [
    { 
      name: 'Rajesh Kumar', 
      status: 'Present', 
      checkIn: '09:15 AM', 
      checkOut: '06:30 PM',
      department: 'Engineering',
      hours: '9.25'
    },
    { 
      name: 'Priya Sharma', 
      status: 'Present', 
      checkIn: '09:00 AM', 
      checkOut: 'Active',
      department: 'Design',
      hours: '-'
    },
    { 
      name: 'Ananya Gupta', 
      status: 'Leave', 
      checkIn: '-', 
      checkOut: '-',
      department: 'Marketing',
      hours: '-',
      leaveType: 'Sick Leave'
    },
    { 
      name: 'Vikram Singh', 
      status: 'Present', 
      checkIn: '09:30 AM', 
      checkOut: 'Active',
      department: 'Engineering',
      hours: '-'
    },
    { 
      name: 'Sneha Patel', 
      status: 'Present', 
      checkIn: '08:45 AM', 
      checkOut: 'Active',
      department: 'Design',
      hours: '-'
    },
    { 
      name: 'Aditya Verma', 
      status: 'Late', 
      checkIn: '10:15 AM', 
      checkOut: 'Active',
      department: 'Engineering',
      hours: '-'
    },
    { 
      name: 'Karthik Reddy', 
      status: 'Present', 
      checkIn: '09:10 AM', 
      checkOut: '06:15 PM',
      department: 'DevOps',
      hours: '9.08'
    },
    { 
      name: 'Meera Nair', 
      status: 'Leave', 
      checkIn: '-', 
      checkOut: '-',
      department: 'Human Resources',
      hours: '-',
      leaveType: 'Casual Leave'
    },
  ];

  const leaveRequests = [
    { 
      name: 'Rohit Sharma', 
      type: 'Annual Leave', 
      from: '15 Feb 2025', 
      to: '18 Feb 2025',
      status: 'Pending',
      days: '4',
      reason: 'Family function'
    },
    { 
      name: 'Ishita Desai', 
      type: 'Sick Leave', 
      from: '12 Feb 2025', 
      to: '12 Feb 2025',
      status: 'Approved',
      days: '1',
      reason: 'Medical checkup'
    },
    { 
      name: 'Arjun Mehta', 
      type: 'Work From Home', 
      from: '14 Feb 2025', 
      to: '14 Feb 2025',
      status: 'Approved',
      days: '1',
      reason: 'Personal work'
    },
  ];

  const stats = [
    { label: 'Total Employees', value: '48' },
    { label: 'Present Today', value: '42' },
    { label: 'On Leave', value: '4' },
    { label: 'Late Arrivals', value: '2' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Present': return 'bg-green-50 text-green-700 border-green-200';
      case 'Late': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Leave': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  const getRequestStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-50 text-green-700 border-green-200';
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Attendance Management</h1>
          <p className="text-slate-600">Track employee attendance and manage leave requests</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 border border-slate-200">
            <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
            <p className="text-sm text-slate-600">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Table */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="text-base font-semibold text-slate-900">Today's Attendance</h3>
            <p className="text-sm text-slate-600 mt-0.5">December 1, 2025</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Employee</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Check In</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Check Out</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Hours</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {attendanceData.map((employee) => (
                  <tr key={employee.name} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{employee.name}</p>
                        <p className="text-xs text-slate-500">{employee.department}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-700">{employee.checkIn}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-700">{employee.checkOut}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-700">{employee.hours}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium border ${getStatusColor(employee.status)}`}>
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leave Requests */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <h3 className="text-base font-semibold text-slate-900">Leave Requests</h3>
            <p className="text-sm text-slate-600 mt-0.5">Pending approvals</p>
          </div>

          <div className="p-4 space-y-3">
            {leaveRequests.map((request) => (
              <div
                key={request.name}
                className="p-4 rounded-lg border border-slate-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{request.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{request.type}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getRequestStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </div>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Duration</span>
                    <span className="text-slate-700 font-medium">{request.days} days</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    {request.from} - {request.to}
                  </div>
                  <div className="text-xs text-slate-600">
                    Reason: {request.reason}
                  </div>
                </div>
                
                {request.status === 'Pending' && (
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors">
                      Approve
                    </button>
                    <button className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition-colors">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
