import React, { useState } from 'react';
import { AlertTriangle, Send, Sparkles, MapPin, Clock, ShieldCheck, HelpCircle, CheckCircle2, ChevronRight, Zap, RefreshCw } from 'lucide-react';
import { submitReport, getReports, getCurrentUser } from '../services/store';
import { HazardReport } from '../types';

interface ResidentScreenProps {
  onOpenSubmitScreen?: () => void;
  onSelectTicket?: (id: string) => void;
}

export const ResidentScreen: React.FC<ResidentScreenProps> = ({ onOpenSubmitScreen, onSelectTicket }) => {
  const user = getCurrentUser();
  const reports = getReports();

  const [streetName, setStreetName] = useState('');
  const [category, setCategory] = useState('Gas Leakage');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastRewardToast, setLastRewardToast] = useState<{ show: boolean; credits: number; newBalance: number } | null>(null);

  // Quick street suggestions in Pakistan
  const streetSuggestions = [
    'Main Boulevard, Gulberg III',
    'Khayaban-e-Shahbaz, DHA Phase 6',
    'I.I. Chundrigar Road, Karachi',
    'Mall Road, Lahore',
    'F-7 Markaz, Islamabad'
  ];

  const categories = [
    { id: 'Gas Leakage', label: 'Gas Leakage', icon: '🔥', highRisk: true },
    { id: 'Live Wire / Electrical', label: 'Live Wire / Electrical', icon: '⚡', highRisk: true },
    { id: 'Street Flooding / Sewage', label: 'Street Flooding / Sewage', icon: '🌊', highRisk: true },
    { id: 'Open Manhole', label: 'Open Manhole Hazard', icon: '🕳️', highRisk: false },
    { id: 'Road Blockade', label: 'Road Blockade', icon: '🚧', highRisk: false },
    { id: 'Fire Hazard', label: 'Fire Hazard', icon: '🧯', highRisk: true },
    { id: 'Other Safety Hazard', label: 'Other Safety Hazard', icon: '⚠️', highRisk: false },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetName.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await submitReport(streetName, category, description);
      setLastRewardToast({
        show: true,
        credits: res.creditsAwarded,
        newBalance: res.newBalance
      });
      // Clear form
      setDescription('');
      setTimeout(() => setLastRewardToast(null), 5000);
    } catch (err) {
      console.error('Error submitting report:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 pb-10">

      {/* Top Mobilink Credit Balance Card */}
      <div className="bg-gradient-to-r from-[#004D40] to-teal-800 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-teal-200 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Mobilink Civic Reward Balance
            </div>
            <div className="text-3xl font-extrabold tracking-tight mt-1 flex items-baseline gap-2">
              <span>{user.creditBalance}</span>
              <span className="text-sm font-semibold text-teal-200">Credits (PKR 10/report)</span>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-md px-3 py-2 rounded-xl border border-white/20 text-center">
            <Sparkles className="w-5 h-5 text-yellow-300 mx-auto mb-0.5" />
            <span className="text-[10px] uppercase font-bold text-teal-100 tracking-wider">+10 / Report</span>
          </div>
        </div>

        <p className="text-[11px] text-teal-200/80 mt-2 font-medium">
          Earn 10 instant Mobilink airtime credits for every verified neighborhood hazard report.
        </p>
      </div>

      {/* Credit Awarded Celebration Toast */}
      {lastRewardToast?.show && (
        <div className="bg-emerald-600 text-white p-3.5 rounded-xl shadow-lg flex items-center justify-between animate-slide-up border border-emerald-400">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-yellow-300 text-lg">
              🎉
            </div>
            <div>
              <div className="text-xs font-bold">+10 Mobilink Credits Earned!</div>
              <div className="text-[11px] text-emerald-100">
                New Total Balance: <span className="font-bold">{lastRewardToast.newBalance} Credits</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setLastRewardToast(null)}
            className="text-xs font-bold underline px-2 py-1 bg-white/15 rounded-md hover:bg-white/25"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Report Khatra Form Card */}
      <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100">
        <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 leading-tight">Report Khatra (رپورٹ خطرہ)</h3>
            <p className="text-xs text-slate-500">Submit neighborhood hazard for instant AI reasoning & confirmation</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Location Input (Street Name) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#004D40]" />
              Street Name / Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Main Boulevard, Gulberg III"
              value={streetName}
              onChange={(e) => setStreetName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none transition-all font-medium text-slate-800 placeholder-slate-400"
            />
            {/* Quick Street Chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="text-[10px] font-bold text-slate-400 self-center">Quick Suggestions:</span>
              {streetSuggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStreetName(s)}
                  className="text-[11px] bg-slate-100 hover:bg-teal-50 hover:text-[#004D40] text-slate-600 px-2 py-0.5 rounded-md font-medium transition-colors border border-slate-200/60"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Hazard Category <span className="text-red-500">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none transition-all font-medium text-slate-800"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.label} {c.highRisk ? '(High Risk Keyword Auto-Confirm)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Description Textarea */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Short Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe the safety issue (Include details like gas leak, live wire hanging, deep water, open manhole, etc.)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none transition-all font-medium text-slate-800 placeholder-slate-400"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              💡 <span className="font-semibold text-slate-600">Tip:</span> Reports containing high risk terms like <span className="text-red-600 font-bold">gas, live wire, flooding</span> trigger instant High Severity confirmation.
            </p>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={isSubmitting || !streetName.trim() || !description.trim()}
            className="w-full py-3.5 px-4 bg-[#004D40] hover:bg-[#00392B] disabled:bg-slate-300 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-hazard transition-all transform active:scale-[0.98]"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-yellow-300" />
                <span>AI Reasoning Engine Analyzing...</span>
              </>
            ) : (
              <>
                <span>Report Khatra (رپورٹ خطرہ)</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>

        </form>
      </div>

      {/* Submitted Reports Feed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#004D40]" />
            Recent Neighborhood Reports
          </h3>
          <span className="text-xs font-semibold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
            {reports.length} Total
          </span>
        </div>

        {reports.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl text-center border border-slate-100 text-slate-500 text-xs">
            No reports submitted yet. Be the first to report a hazard!
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              onClick={() => onSelectTicket?.(report.id)}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-2.5 cursor-pointer hover:border-teal-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#004D40]">{report.category}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{report.formattedTime}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {report.streetName}
                  </div>
                </div>

                {/* Confirmation Status Badge */}
                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      report.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    {report.status === 'confirmed' ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Confirmed
                      </>
                    ) : (
                      <>
                        <HelpCircle className="w-3 h-3 text-amber-600" />
                        Unconfirmed
                      </>
                    )}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                {report.description}
              </p>

              {/* AI Reasoning Box */}
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 text-[11px] space-y-1">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-700 flex items-center gap-1">
                    🧠 AI Severity:
                    <span
                      className={`font-bold px-1.5 py-0.2 rounded ${
                        report.severity === 'High'
                          ? 'bg-red-100 text-red-700'
                          : report.severity === 'Medium'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {report.severity}
                    </span>
                  </span>
                  <span className="text-slate-500 font-medium">
                    Confidence: <span className="font-bold text-[#004D40]">{report.confidenceScore}%</span>
                  </span>
                </div>

                <p className="text-slate-500 leading-tight">
                  <span className="font-semibold text-slate-700">Reason:</span> {report.decisionReason}
                </p>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};
