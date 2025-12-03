import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function AnalyticsSection() {
  const weeklyData = [
    { day: 'Mon', completed: 12, inProgress: 5 },
    { day: 'Tue', completed: 15, inProgress: 7 },
    { day: 'Wed', completed: 10, inProgress: 4 },
    { day: 'Thu', completed: 18, inProgress: 6 },
    { day: 'Fri', completed: 14, inProgress: 8 },
    { day: 'Sat', completed: 8, inProgress: 3 },
    { day: 'Sun', completed: 5, inProgress: 2 },
  ];

  const priorityData = [
    { name: 'High', value: 35, color: '#dc2626' },
    { name: 'Medium', value: 45, color: '#f59e0b' },
    { name: 'Low', value: 20, color: '#3b82f6' },
  ];

  const performanceData = [
    { month: 'Jan', efficiency: 78 },
    { month: 'Feb', efficiency: 82 },
    { month: 'Mar', efficiency: 85 },
    { month: 'Apr', efficiency: 88 },
    { month: 'May', efficiency: 91 },
    { month: 'Jun', efficiency: 94 },
  ];

  const topPerformers = [
    { name: 'Priya Sharma', tasks: 45, efficiency: 96 },
    { name: 'Arjun Mehta', tasks: 42, efficiency: 94 },
    { name: 'Sneha Patel', tasks: 38, efficiency: 92 },
    { name: 'Rahul Kumar', tasks: 35, efficiency: 90 },
    { name: 'Ananya Singh', tasks: 32, efficiency: 88 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Analytics</h1>
        <p className="text-slate-600">Track team performance and productivity metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Performance */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-1">Weekly Performance</h3>
            <p className="text-sm text-slate-600">Task completion trends</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '12px' }} />
              <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="inProgress" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-1">Priority Mix</h3>
            <p className="text-sm text-slate-600">Task distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {priorityData.map((item) => (
              <div key={item.name} className="text-center">
                <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }} />
                <p className="text-xs text-slate-600">{item.name}</p>
                <p className="text-sm font-semibold text-slate-800">{item.value}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Efficiency Trend */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-1">Team Efficiency Trend</h3>
            <p className="text-sm text-slate-600">6 month overview</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
              <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-slate-900 mb-1">Top Performers</h3>
            <p className="text-sm text-slate-600">This month</p>
          </div>
          <div className="space-y-3">
            {topPerformers.map((performer, index) => (
              <div
                key={performer.name}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{performer.name}</p>
                  <p className="text-xs text-slate-500">{performer.tasks} tasks completed</p>
                </div>
                <div className="text-right">
                  <div className="px-2.5 py-1 rounded-md bg-green-50 text-green-700 text-sm font-semibold border border-green-200">
                    {performer.efficiency}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
