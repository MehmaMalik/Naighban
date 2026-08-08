import React, { useState } from 'react';
import { Shield, Bell, AlertTriangle, Flame, HelpCircle, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { getCurrentUser, getReports } from '../services/store';

interface HomeScreenProps {
  onNavigateToReports: () => void;
  onOpenSubmitScreen: () => void;
  onSelectTicket?: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigateToReports, onOpenSubmitScreen, onSelectTicket }) => {
  const user = getCurrentUser();
  const reports = getReports();
  const [showNotificationToast, setShowNotificationToast] = useState(false);

  return (
    <div className="space-y-5 pb-4">

      {/* Screen Header Bar matching visual screenshot */}
      <div className="flex items-center justify-between px-1 py-1">
        <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center border border-teal-100">
          <Shield className="w-5 h-5 text-[#004D40] fill-[#004D40]/15 stroke-[2.2]" />
        </div>

        <h1 className="text-xl font-extrabold text-[#004D40] tracking-tight">
          Nigheban
        </h1>

        <button
          onClick={() => setShowNotificationToast(!showNotificationToast)}
          className="relative p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <Bell className="w-5 h-5 text-[#004D40] fill-[#004D40]" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>

      {showNotificationToast && (
        <div className="bg-slate-800 text-white text-xs p-3 rounded-xl shadow-md flex items-center justify-between animate-fadeIn">
          <span>🔔 2 new hazard alerts verified in Islamabad region.</span>
          <button onClick={() => setShowNotificationToast(false)} className="text-slate-400 hover:text-white font-bold ml-2">✕</button>
        </div>
      )}

      {/* Primary Action Red Button: Report Khatra */}
      <button
        onClick={onOpenSubmitScreen}
        className="w-full py-4 px-6 bg-[#B71C1C] hover:bg-[#991B1B] text-white font-extrabold text-lg rounded-2xl flex items-center justify-center gap-2.5 shadow-lg shadow-red-900/20 transition-all transform active:scale-[0.98] border border-red-800/40"
      >
        <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
        <span>Report Khatra</span>
      </button>

      {/* Your Safety Credits Card matching design screenshot */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#004D40] flex items-center justify-center shadow-md flex-shrink-0">
          <Shield className="w-7 h-7 text-[#80E9D2] stroke-[2.2]" />
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-500">Your Safety Credits</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-extrabold text-[#004D40] tracking-tight">{user.creditBalance}</span>
            <span className="text-xs font-semibold text-slate-600">Mobilink Credits</span>
          </div>
        </div>
      </div>

      {/* Nearby Alerts Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-extrabold text-slate-800 tracking-tight">
            Nearby Alerts
          </h2>
          <button
            onClick={onNavigateToReports}
            className="text-xs font-bold text-[#004D40] hover:underline"
          >
            View All
          </button>
        </div>

        {/* Nearby Alert Cards matching exact design screenshot */}
        <div className="space-y-3">

          {/* Alert Card 1: Suspicious Activity Reported */}
          <div
            onClick={() => onSelectTicket?.('TCK-4921')}
            className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between cursor-pointer hover:border-teal-300 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[#8D6E63]/15 text-[#5D4037] flex items-center justify-center flex-shrink-0 border border-[#8D6E63]/20">
                <HelpCircle className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-800 leading-tight">
                  Suspicious Activity Reported
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Sector G-11, Islamabad
                </p>
                <span className="text-[10px] text-slate-400 font-medium">
                  10 mins ago
                </span>
              </div>
            </div>
            {/* Status Dot: Amber */}
            <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500 flex-shrink-0" />
          </div>

          {/* Alert Card 2: Fire in Commercial Area */}
          <div
            onClick={() => onSelectTicket?.('TCK-901')}
            className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between cursor-pointer hover:border-teal-300 transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 border border-red-200">
                <Flame className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-800 leading-tight">
                  Fire in Commercial Area
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Blue Area, Islamabad
                </p>
                <span className="text-[10px] text-slate-400 font-medium">
                  25 mins ago
                </span>
              </div>
            </div>
            {/* Status Dot: Red */}
            <div className="w-3 h-3 rounded-full bg-red-600 border border-red-700 flex-shrink-0" />
          </div>

          {/* Alert Card 3: Road Blockage Cleared */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 border border-emerald-200">
                <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-800 leading-tight">
                  Road Blockage Cleared
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Kashmir Highway
                </p>
                <span className="text-[10px] text-slate-400 font-medium">
                  1 hour ago
                </span>
              </div>
            </div>
            {/* Status Dot: Dark Teal / Green */}
            <div className="w-3 h-3 rounded-full bg-[#004D40] border border-teal-800 flex-shrink-0" />
          </div>

        </div>
      </div>

    </div>
  );
};
