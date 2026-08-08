import React from 'react';
import { Shield, User, Smartphone, RefreshCw, LogOut, CheckCircle2, Lock } from 'lucide-react';
import { getCurrentUser, logoutUser, resetDemoData } from '../services/store';

interface SettingsScreenProps {
  onLogout: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onLogout }) => {
  const user = getCurrentUser();

  const handleReset = () => {
    resetDemoData();
  };

  const handleLogout = () => {
    logoutUser();
    onLogout();
  };

  return (
    <div className="space-y-4 pb-10">

      {/* User Profile Card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-[#004D40] text-white flex items-center justify-center mx-auto mb-3 text-xl font-bold shadow-md">
          🇵🇰
        </div>
        <h2 className="text-base font-bold text-slate-800">{user.mobileNumber}</h2>
        <p className="text-xs text-slate-500 font-medium">CNIC: {user.cnic}</p>
        <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold px-3 py-1 rounded-full mt-3">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verified Citizen Account</span>
        </div>
      </div>

      {/* Settings Actions */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Account & Data</h3>

        <div className="flex items-center justify-between py-2 border-b border-slate-100">
          <div>
            <div className="text-xs font-bold text-slate-800">Mobilink Credit Balance</div>
            <div className="text-[11px] text-slate-500">Current available safety reward credits</div>
          </div>
          <span className="text-sm font-extrabold text-[#004D40]">{user.creditBalance} Credits</span>
        </div>

        <button
          onClick={handleReset}
          className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center justify-between transition-colors"
        >
          <span className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-[#004D40]" />
            <span>Reset Demo Credit Balance to 450</span>
          </span>
          <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-bold">Reset</span>
        </button>

        <button
          onClick={handleLogout}
          className="w-full py-2.5 px-3 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-xl flex items-center justify-between transition-colors border border-red-200/60"
        >
          <span className="flex items-center gap-2">
            <LogOut className="w-4 h-4 text-red-600" />
            <span>Log Out of Session</span>
          </span>
          <span className="text-[10px] bg-red-100 px-2 py-0.5 rounded font-bold">Logout</span>
        </button>
      </div>

      {/* Protocol Banner */}
      <div className="bg-[#E0F2FE]/80 border border-sky-200 rounded-2xl p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-[#0369A1] flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-[#0369A1]">Civic Guardian Protocol</h4>
          <p className="text-[11px] text-[#0369A1]/90 leading-relaxed mt-0.5">
            All hazard submissions are protected by end-to-end encryption. Reports are verified automatically via location cluster scoring and AI reasoning.
          </p>
        </div>
      </div>

    </div>
  );
};
