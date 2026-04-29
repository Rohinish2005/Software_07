import React from 'react';
import { LayoutDashboard, Sprout, TrendingUp, Bug, CloudSun, Settings, LogOut, Landmark, Truck } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner', label: 'Crop Planner', icon: Sprout },
    { id: 'market', label: 'Market Insights', icon: TrendingUp },
    { id: 'pests', label: 'Pest Monitor', icon: Bug },
    { id: 'weather', label: 'Weather Center', icon: CloudSun },
    { id: 'loans', label: 'Bank Loans', icon: Landmark },
    { id: 'logistics', label: 'Logistics', icon: Truck },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col border-r border-slate-800">
      <div className="p-6 border-bottom border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Sprout size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AgroPulse</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-medium">Smart Farm Advisor</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-emerald-500/10 text-emerald-400" 
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-colors",
              activeTab === item.id ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-200"
            )} />
            <span className="font-medium text-sm">{item.label}</span>
            {activeTab === item.id && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-all">
          <Settings size={20} />
          <span className="font-medium text-sm">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all">
          <LogOut size={20} />
          <span className="font-medium text-sm">Log out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
