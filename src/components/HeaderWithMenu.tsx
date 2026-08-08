import React, { useState } from 'react';
import { ArrowLeft, Menu, X, Shield, Home, ClipboardList, LayoutGrid, Settings, Sparkles, LogOut, RefreshCw, User, ShieldAlert } from 'lucide-react';
import { NavigationTab, UserRole } from '../types';
import { getCurrentUser, logoutUser, resetDemoData } from '../services/store';

interface HeaderWithMenuProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  onLogout: () => void;
}

export const HeaderWithMenu: React.FC<HeaderWithMenuProps> = ({
  title = "Nigheban",
  showBack = true,
  onBack,
  activeTab,
  onTabChange,
  onLogout
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const user = getCurrentUser();

  const handleNavClick = (tab: NavigationTab) => {
    onTabChange(tab);
    setIsMenuOpen(false);
  };

  const handleResetData = () => {
    resetDemoData();
    setIsMenuOpen(false);
  };

  const handleLogoutClick = () => {
    logoutUser();
    setIsMenuOpen(false);
    onLogout();
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="bg-[#004D40] text-white px-4 py-3 sticky top-0 z-40 shadow-md border-b border-teal-900 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {/* Back Button */}
          {showBack && (
            <button
              onClick={onBack ? onBack : () => onTabChange('home')}
              className="p-1.5 rounded-full hover:bg-white/15 text-teal-100 transition-colors flex items-center justify-center"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}

          {/* Logo & Title */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
              <Shield className="w-4 h-4 text-emerald-300 stroke-[2.2]" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight leading-none text-white flex items-center gap-1.5">
                <span>{title}</span>
                {title === "Nigheban" && <span className="text-[10px] text-teal-300 font-normal">نگہبان</span>}
              </h1>
            </div>
          </div>
        </div>

        {/* Right side Menu Hamburger Icon */}
        <div className="flex items-center gap-2">
          {/* Credit balance badge */}
          <div className="hidden sm:flex items-center gap-1 bg-white/15 px-2.5 py-1 rounded-full text-xs font-bold text-yellow-300 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{user.creditBalance} Credits</span>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center"
            title="Open Menu"
          >
            {isMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </header>

      {/* Slide-Over Drawer Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-fadeIn">
          {/* Drawer backdrop click handler */}
          <div className="flex-1" onClick={() => setIsMenuOpen(false)} />

          {/* Drawer Content */}
          <div className="w-72 bg-white h-full shadow-2xl flex flex-col justify-between p-5 animate-slide-up border-l border-slate-200">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#004D40] text-white flex items-center justify-center font-bold">
                    🛡️
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#004D40]">Nigheban App Menu</h3>
                    <p className="text-[10px] text-slate-500">Civic Guardian Pakistan</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Resident Credit Summary Card */}
              <div className="bg-gradient-to-r from-[#004D40] to-teal-800 p-3.5 rounded-2xl text-white mb-5 shadow-sm">
                <div className="text-[10px] font-medium text-teal-200 uppercase tracking-wider">Safety Credit Balance</div>
                <div className="text-xl font-extrabold text-white flex items-baseline gap-1 mt-0.5">
                  <span>{user.creditBalance}</span>
                  <span className="text-xs font-semibold text-teal-200">Mobilink Credits</span>
                </div>
                <div className="text-[10px] text-teal-200/80 mt-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                  <span>+10 Credits awarded per verified report</span>
                </div>
              </div>

              {/* Menu Navigation Links */}
              <div className="space-y-1 text-xs font-bold">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider px-2 mb-1">Navigation</div>

                <button
                  onClick={() => handleNavClick('home')}
                  className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition-colors ${
                    activeTab === 'home'
                      ? 'bg-teal-50 text-[#004D40] font-extrabold border border-teal-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Home className="w-4 h-4 text-[#004D40]" />
                  <span>Home (Report Khatra)</span>
                </button>

                <button
                  onClick={() => handleNavClick('reports')}
                  className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition-colors ${
                    activeTab === 'reports'
                      ? 'bg-teal-50 text-[#004D40] font-extrabold border border-teal-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ClipboardList className="w-4 h-4 text-[#004D40]" />
                  <span>Reports Feed</span>
                </button>

                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition-colors ${
                    activeTab === 'dashboard'
                      ? 'bg-red-50 text-red-700 font-extrabold border border-red-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4 text-red-600" />
                  <span>Authority Dashboard</span>
                </button>

                <button
                  onClick={() => handleNavClick('settings')}
                  className={`w-full py-2.5 px-3 rounded-xl flex items-center gap-3 transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-teal-50 text-[#004D40] font-extrabold border border-teal-200/60'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Settings className="w-4 h-4 text-[#004D40]" />
                  <span>Settings & Profile</span>
                </button>
              </div>

              {/* Utility Section */}
              <div className="mt-5 space-y-1 border-t border-slate-100 pt-4">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider px-2 mb-1">Actions</div>

                <button
                  onClick={handleResetData}
                  className="w-full py-2 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 rounded-xl flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
                  <span>Reset Demo Credits to 450</span>
                </button>
              </div>
            </div>

            {/* Footer Logout Button */}
            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={handleLogoutClick}
                className="w-full py-2.5 px-4 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2 border border-red-200/60 transition-colors"
              >
                <LogOut className="w-4 h-4 text-red-600" />
                <span>Log Out</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
