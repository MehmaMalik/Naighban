import React, { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';

interface MobileContainerProps {
  children: React.ReactNode;
}

export const MobileContainer: React.FC<MobileContainerProps> = ({ children }) => {
  const [isMobileFrameView, setIsMobileFrameView] = useState(true);

  return (
    <div className="min-h-screen bg-slate-200 flex flex-col items-center justify-start sm:py-6">

      {/* View Mode Toggle Header for Desktop */}
      <div className="hidden sm:flex items-center gap-2 mb-3 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-300 text-xs font-semibold text-slate-700">
        <span className="text-slate-500">View Mode:</span>
        <button
          onClick={() => setIsMobileFrameView(true)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            isMobileFrameView ? 'bg-[#004D40] text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile Device Frame</span>
        </button>
        <button
          onClick={() => setIsMobileFrameView(false)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${
            !isMobileFrameView ? 'bg-[#004D40] text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Full Width</span>
        </button>
      </div>

      {/* Main Container */}
      <div
        className={`w-full transition-all duration-300 ${
          isMobileFrameView
            ? 'max-w-md bg-slate-100 min-h-[780px] sm:rounded-[36px] sm:border-[10px] sm:border-slate-800 sm:shadow-2xl overflow-hidden relative flex flex-col'
            : 'max-w-3xl bg-slate-100 min-h-screen sm:rounded-2xl sm:shadow-xl'
        }`}
      >
        {children}
      </div>
    </div>
  );
};
