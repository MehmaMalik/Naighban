import React, { useState } from 'react';
import { ArrowLeft, MapPin, Camera, Send, RefreshCw, CheckCircle2, Sparkles, X, Flame, ShieldAlert, PhoneCall, HeartPulse, PhoneOff, Radio } from 'lucide-react';
import { submitReport } from '../services/store';

interface SubmitReportScreenProps {
  onBack: () => void;
  onSuccess: () => void;
}

interface SimulatedCall {
  name: string;
  number: string;
  icon: string;
}

export const SubmitReportScreen: React.FC<SubmitReportScreenProps> = ({ onBack, onSuccess }) => {
  const [streetName, setStreetName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Gas Leakage');
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [activeCallSimulation, setActiveCallSimulation] = useState<SimulatedCall | null>(null);

  // Emergency contact services
  const emergencyContacts = [
    { id: 'fire', name: 'Fire Brigade', number: '16', icon: '🔥', color: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' },
    { id: 'police', name: 'Police 15', number: '15', icon: '👮', color: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' },
    { id: 'rescue', name: 'Rescue 1122', number: '1122', icon: '🚑', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' },
    { id: 'ambulance', name: 'Ambulance', number: '115', icon: '🏥', color: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100' },
  ];

  const streetSuggestions = [
    'Main Boulevard, Gulberg III',
    'Khayaban-e-Shahbaz, DHA Phase 6',
    'I.I. Chundrigar Road, Karachi',
    'Sector G-11, Islamabad',
    'Blue Area, Islamabad'
  ];

  const handleEmergencyCall = (contact: { name: string; number: string; icon: string }) => {
    setActiveCallSimulation(contact);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetName.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await submitReport(streetName, category, description);
      setShowSuccessToast(true);
      setTimeout(() => {
        onSuccess();
      }, 1200);
    } catch (err) {
      console.error('Error submitting report:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 pb-8 min-h-[640px] flex flex-col justify-between relative">

      {/* Screen Header Bar matching visual screenshot */}
      <div className="bg-white px-2 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full text-[#004D40] hover:bg-slate-100 transition-colors"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <h1 className="text-lg font-extrabold text-[#004D40] tracking-tight">
            Submit Safety Report
          </h1>
        </div>
      </div>

      {/* Simulated Emergency Call Popup Modal */}
      {activeCallSimulation && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 text-center max-w-xs w-full shadow-2xl border border-slate-100 space-y-4 animate-slide-up">
            <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto text-3xl shadow-lg shadow-red-900/30 animate-pulse">
              {activeCallSimulation.icon}
            </div>

            <div>
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider mb-1">
                <Radio className="w-4 h-4 animate-ping" />
                <span>Simulated Emergency Call</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">
                Connecting to {activeCallSimulation.name}...
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Dialing Helpline <span className="font-bold text-[#004D40]">{activeCallSimulation.number}</span>
              </p>
            </div>

            <div className="bg-slate-100 p-3 rounded-2xl text-[11px] text-slate-600 font-medium">
              🚨 Demo Mode Simulation: Location dispatch signal transmitted to emergency control room.
            </div>

            <button
              onClick={() => setActiveCallSimulation(null)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <PhoneOff className="w-4 h-4" />
              <span>Cancel Emergency Call</span>
            </button>
          </div>
        </div>
      )}

      {showSuccessToast && (
        <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-lg flex items-center justify-between animate-slide-up border border-emerald-400">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-yellow-300" />
            <div>
              <div className="text-xs font-bold">Report Submitted & AI Evaluated!</div>
              <div className="text-[11px] text-emerald-100">+10 Mobilink Credits added to your balance</div>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-yellow-300 animate-bounce" />
        </div>
      )}

      {/* QUICK EMERGENCY CONTACT BUTTONS ROW */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider flex items-center gap-1">
            <PhoneCall className="w-3 h-3 animate-pulse" />
            Quick Emergency Hotlines (Tap to Call Demo)
          </span>
          <span className="text-[9px] text-slate-400 font-semibold">Instant Response</span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {emergencyContacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => handleEmergencyCall(contact)}
              className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all transform active:scale-95 shadow-sm ${contact.color}`}
            >
              <span className="text-xl mb-1">{contact.icon}</span>
              <span className="text-[10px] font-extrabold leading-tight">{contact.name}</span>
              <span className="text-[9px] font-bold opacity-80">({contact.number})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Card Container with top cyan gradient line matching screenshot */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm relative overflow-hidden flex-1 flex flex-col justify-between">

        {/* Top Cyan/Teal Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#80E9D2] via-teal-500 to-[#004D40]" />

        <form onSubmit={handleSubmit} className="space-y-4 pt-1 flex-1 flex flex-col justify-between">

          <div className="space-y-4">
            {/* Prompt Text */}
            <p className="text-xs font-medium text-slate-600 leading-relaxed">
              Please provide details about the incident or hazard to alert the community.
            </p>

            {/* Input 1: Street Name / Location */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Street Name / Location
              </label>
              <div className="relative flex items-center">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="e.g., Main St & 4th Ave"
                  value={streetName}
                  onChange={(e) => setStreetName(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-3 text-xs bg-[#E0F2FE]/40 border border-sky-200/80 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none transition-all font-medium text-slate-800 placeholder-slate-400"
                />
              </div>

              {/* Quick Pakistani street suggestions */}
              <div className="flex flex-wrap gap-1 mt-2">
                {streetSuggestions.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStreetName(s)}
                    className="text-[10px] bg-slate-100 hover:bg-teal-50 hover:text-[#004D40] text-slate-600 px-2 py-0.5 rounded-md font-medium transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Hazard Category Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Category / Hazard Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-[#E0F2FE]/40 border border-sky-200/80 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none font-medium text-slate-800"
              >
                <option value="Gas Leakage">💨 Gas Leakage (High Risk Auto-Confirm)</option>
                <option value="Live Wire / Electrical">⚡ Live Wire / Electrical (High Risk Auto-Confirm)</option>
                <option value="Street Flooding / Sewage">🌊 Street Flooding (High Risk Auto-Confirm)</option>
                <option value="Fire in Commercial Area">🔥 Fire in Commercial Area (High Risk Auto-Confirm)</option>
                <option value="Suspicious Activity Reported">❓ Suspicious Activity Reported</option>
                <option value="Open Manhole">🕳️ Open Manhole</option>
                <option value="Road Blockage">🚧 Road Blockage</option>
              </select>
            </div>

            {/* Input 2: Description of Khatra */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Description of Khatra
              </label>
              <textarea
                required
                rows={3}
                placeholder="Describe what happened or the hazard you observed..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3.5 text-xs bg-[#E0F2FE]/40 border border-sky-200/80 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none transition-all font-medium text-slate-800 placeholder-slate-400 resize-none"
              />
            </div>

            {/* Input 3: Attach Evidence (Optional) */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Attach Evidence (Optional)
              </label>

              {attachedImage ? (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 max-h-36 flex items-center justify-center">
                  <img src={attachedImage} alt="Hazard Evidence" className="w-full h-36 object-cover" />
                  <button
                    type="button"
                    onClick={() => setAttachedImage(null)}
                    className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="border-2 border-dashed border-sky-200/90 bg-[#E0F2FE]/30 hover:bg-[#E0F2FE]/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="w-12 h-12 rounded-full bg-sky-100 text-[#004D40] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Tap to upload photos</span>
                  <span className="text-[10px] text-slate-400 mt-0.5">JPEG, PNG up to 10MB</span>
                </label>
              )}
            </div>
          </div>

          {/* Main Action Button matching exact screenshot: Submit Report ➢ */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting || !streetName.trim() || !description.trim()}
              className="w-full py-3.5 px-4 bg-[#004D40] hover:bg-[#00392B] disabled:bg-slate-300 text-white font-extrabold text-xs rounded-full flex items-center justify-center gap-2 shadow-md transition-all transform active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-yellow-300" />
                  <span>AI Reasoning & Registering...</span>
                </>
              ) : (
                <>
                  <span>Submit Report</span>
                  <Send className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
