import React from 'react';
import { Shield, User, ShieldAlert, LogOut, Sparkles, RefreshCw } from 'lucide-react';
import { UserRole, ResidentUser } from '../types';
import { logoutUser, resetDemoData } from '../services/store';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  user: ResidentUser;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  user,
  onLogout
}) => {
  const handleLogoutClick = () => {
    logoutUser();
    onLogout();
  };

  return (
    <header className="bg-[#004D40] text-white shadow-md border-b border-teal-900 sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 py-3">

        {/* Top Brand & Balance Bar */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
              <Shield className="w-5 h-5 text-emerald-300 stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight leading-none text-white">
                Nigheban <span className="text-[10px] text-teal-300 font-normal ml-1">نگہبان</span>
              </h1>
              <p className="text-[10px] text-teal-200/80 font-medium">Civic Safety System</p>
            </div>
          </div>

          {/* User Status / Credit Pill */}
          <div className="flex items-center gap-2">
            {currentRole === 'resident' && (
              <div className="bg-white/15 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-white/20 text-yellow-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{user.creditBalance} Credits</span>
              </div>
            )}

            <button
              onClick={handleLogoutClick}
              title="Logout / Switch User"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-teal-100 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Mode Switcher Tabs */}
        <div className="bg-black/20 p-1 rounded-xl flex gap-1 border border-white/10 text-xs font-semibold">
          <button
            onClick={() => onRoleChange('resident')}
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
              currentRole === 'resident'
                ? 'bg-white text-[#004D40] font-bold shadow-sm'
                : 'text-teal-100 hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Resident Screen</span>
          </button>

          <button
            onClick={() => onRoleChange('authority')}
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all ${
              currentRole === 'authority'
                ? 'bg-[#E53935] text-white font-bold shadow-sm'
                : 'text-teal-100 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Authority Dashboard</span>
          </button>
        </div>

      </div>
    </header>
  );
};
