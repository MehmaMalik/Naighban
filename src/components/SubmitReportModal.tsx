import React, { useState } from 'react';
import { AlertTriangle, Send, X, MapPin, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { submitReport } from '../services/store';

interface SubmitReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const SubmitReportModal: React.FC<SubmitReportModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [streetName, setStreetName] = useState('');
  const [category, setCategory] = useState('Fire in Commercial Area');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const streetSuggestions = [
    'Sector G-11, Islamabad',
    'Blue Area, Islamabad',
    'Kashmir Highway, Islamabad',
    'Main Boulevard, Gulberg III',
    'Khayaban-e-Shahbaz, Karachi'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetName.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await submitReport(streetName, category, description);
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100 animate-slide-up">

        {/* Modal Header */}
        <div className="bg-[#B71C1C] px-5 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-base">
            <AlertTriangle className="w-5 h-5" />
            <span>Report Khatra (رپورٹ خطرہ)</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#004D40]" />
              Street Name / Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Blue Area, Islamabad"
              value={streetName}
              onChange={(e) => setStreetName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none font-medium text-slate-800"
            />
            <div className="flex flex-wrap gap-1 mt-2">
              {streetSuggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStreetName(s)}
                  className="text-[10px] bg-slate-100 hover:bg-teal-50 hover:text-[#004D40] text-slate-600 px-2 py-0.5 rounded-md font-medium"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Hazard Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none font-medium text-slate-800"
            >
              <option value="Fire in Commercial Area">🔥 Fire in Commercial Area (High Risk)</option>
              <option value="Gas Leakage">💨 Gas Leakage (High Risk)</option>
              <option value="Live Wire / Electrical">⚡ Live Wire / Electrical (High Risk)</option>
              <option value="Suspicious Activity Reported">❓ Suspicious Activity Reported</option>
              <option value="Road Blockage / Landslide">🚧 Road Blockage / Landslide</option>
              <option value="Open Manhole">🕳️ Open Manhole</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Short Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe the hazard..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none font-medium text-slate-800"
            />
          </div>

          {/* Award info */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2 text-emerald-800 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Earn +10 Mobilink Credits immediately upon submission!</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !streetName.trim() || !description.trim()}
            className="w-full py-3.5 px-4 bg-[#B71C1C] hover:bg-red-800 disabled:bg-slate-300 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all transform active:scale-[0.98]"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Analyzing AI Decision...</span>
              </>
            ) : (
              <>
                <span>Submit Khatra Report</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
