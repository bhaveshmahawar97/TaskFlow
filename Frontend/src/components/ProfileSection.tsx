import { Mail, Phone, MapPin, Calendar, Briefcase, Award } from 'lucide-react';

export function ProfileSection() {
  const stats = [
    { label: 'Tasks Completed', value: '156' },
    { label: 'In Progress', value: '8' },
    { label: 'Total Projects', value: '24' },
    { label: 'Team Members', value: '48' },
  ];

  const skills = [
    { name: 'Project Management', level: 90 },
    { name: 'React Development', level: 95 },
    { name: 'Node.js & APIs', level: 88 },
    { name: 'UI/UX Design', level: 82 },
  ];

  const recentActivity = [
    { action: 'Completed', task: 'API Integration for Payment Gateway', time: '2 hours ago' },
    { action: 'Started', task: 'Mobile App UI Design', time: '5 hours ago' },
    { action: 'Submitted', task: 'Client Presentation Deck', time: '1 day ago' },
    { action: 'Updated', task: 'Database Schema Documentation', time: '2 days ago' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">Profile</h1>
        <p className="text-slate-600">Manage your profile information and track your performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-lg border border-slate-200">
          <div className="h-24 bg-blue-600 rounded-t-lg"></div>
          <div className="p-6 -mt-12">
            <div className="w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4 border-4 border-white shadow-lg">
              <span className="text-2xl font-bold">AM</span>
            </div>

            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-1">Arjun Mehta</h3>
              <p className="text-sm text-slate-600 mb-3">Senior Full Stack Developer</p>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-md text-xs font-medium border border-green-200">
                <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                Active
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>arjun.mehta@company.in</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>Bangalore, Karnataka</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>Joined March 2022</span>
              </div>
            </div>

            <button className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats and Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-lg p-5 border border-slate-200">
                <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-xs text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-slate-400" />
              <h3 className="text-base font-semibold text-slate-900">Skills & Expertise</h3>
            </div>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-700">{skill.name}</span>
                    <span className="text-sm font-semibold text-blue-600">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-5 h-5 text-slate-400" />
              <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">{activity.action}</span> {activity.task}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
