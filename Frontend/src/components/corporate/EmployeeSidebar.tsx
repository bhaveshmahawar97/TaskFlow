import { CheckSquare, CheckCircle2, User } from 'lucide-react';

interface EmployeeSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function EmployeeSidebar({ activeTab, onTabChange }: EmployeeSidebarProps) {
  const menuItems = [
    { id: 'my-tasks', label: 'My Tasks', icon: CheckSquare },
    { id: 'completed', label: 'Completed Tasks', icon: CheckCircle2 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-73px)]">
      <div className="p-6">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === item.id
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
