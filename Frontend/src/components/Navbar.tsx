import { Bell, Search, Menu, Settings } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between max-w-[1920px] mx-auto">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-sm font-bold">T</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">TaskFlow</h2>
              <p className="text-xs text-slate-500">Enterprise</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-lg px-4 py-2 border border-slate-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search tasks, projects..."
              className="bg-transparent border-none outline-none text-sm w-64 text-slate-700 placeholder:text-slate-400"
            />
          </div>
          
          <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
          </button>
          
          <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-slate-600" />
          </button>
          
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">Arjun Mehta</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-semibold">AM</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
