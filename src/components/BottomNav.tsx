import React from 'react';
import { Home, ClipboardList, LayoutGrid, Settings } from 'lucide-react';
import { NavigationTab } from '../types';

interface BottomNavProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home' as NavigationTab, label: 'Home', icon: Home },
    { id: 'reports' as NavigationTab, label: 'Reports', icon: ClipboardList },
    { id: 'dashboard' as NavigationTab, label: 'Dashboard', icon: LayoutGrid },
    { id: 'settings' as NavigationTab, label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-around sticky bottom-0 z-30 shadow-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive ? 'text-[#004D40]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div
              className={`p-2 rounded-2xl flex items-center justify-center transition-all ${
                isActive ? 'bg-[#80E9D2]/40 text-[#004D40]' : 'bg-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 stroke-[2.2]`} />
            </div>
            <span className={`text-[11px] font-semibold mt-0.5 ${isActive ? 'font-bold text-[#004D40]' : 'text-slate-500'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
