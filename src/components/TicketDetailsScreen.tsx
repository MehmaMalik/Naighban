import React, { useState } from 'react';
import { ArrowLeft, MapPin, FileText, User, AlertTriangle, CheckCircle2, Sparkles, Navigation, Phone, ShieldCheck, Check, Send } from 'lucide-react';
import { getTickets, resolveTicket } from '../services/store';
import { AlertTicket } from '../types';

interface TicketDetailsScreenProps {
  ticketId?: string;
  onBack: () => void;
}

export const TicketDetailsScreen: React.FC<TicketDetailsScreenProps> = ({ ticketId, onBack }) => {
  const tickets = getTickets();

  // Find ticket or use default ticket matching screenshot (#4921)
  const ticket: AlertTicket = tickets.find(t => t.id === ticketId) || tickets[0] || {
    id: 'TCK-4921',
    reportId: 'rep-4921',
    streetName: '1420 5th Street, Industrial Zone Sector 4',
    category: 'Suspicious Activity Reported',
    description: 'Reporter observed suspicious activity near the abandoned warehouse on 5th Street. Individuals were seen unloading unidentifiable crates from an unmarked white van late at night. The reporter noted the lack of lighting in the area makes it a frequent spot for unauthorized dumping. Requesting a patrol unit to investigate and potentially secure the perimeter.',
    severity: 'High',
    confidenceScore: 92,
    decisionReason: 'Patterns suggest recurring safety concerns in this area during late hours. Historical data indicates a 40% increase in similar reports within a 1-mile radius over the past 30 days. Priority dispatch recommended.',
    status: 'Open',
    createdAt: Date.now() - 25 * 60 * 1000,
    urduLabel: 'Ticket #4921'
  };

  const [currentStatus, setCurrentStatus] = useState(ticket.status);
  const [isDispatched, setIsDispatched] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const handleResolve = () => {
    resolveTicket(ticket.id);
    setCurrentStatus('Resolved');
  };

  const handleDispatch = () => {
    setIsDispatched(true);
  };

  return (
    <div className="space-y-4 pb-8 min-h-[640px] flex flex-col justify-between">

      {/* Screen Header Bar matching design screenshot */}
      <div className="bg-white px-2 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full text-[#004D40] hover:bg-slate-100 transition-colors"
            title="Back"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <h1 className="text-lg font-extrabold text-[#004D40] tracking-tight">
            Ticket #{ticket.id.replace('TCK-', '')}
          </h1>
        </div>

        {/* Top Status & Timestamp Row */}
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              currentStatus === 'Resolved'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-[#004D40] text-white'
            }`}
          >
            {currentStatus === 'Resolved' ? 'Resolved' : 'Under Review'}
          </span>
          <span className="text-[10px] text-slate-400 font-semibold">
            Oct 28, 2026 – 23:45
          </span>
        </div>
      </div>

      <div className="space-y-3.5 flex-1">

        {/* Card 1: Incident Description */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
            <FileText className="w-4 h-4 text-[#004D40]" />
            <span>Incident Description</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            {ticket.description}
          </p>
        </div>

        {/* Card 2: Precise Location & Interactive Map Preview */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>Precise Location</span>
            </div>
            <button
              onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(ticket.streetName)}`, '_blank')}
              className="flex items-center gap-1 text-[11px] font-bold text-[#004D40] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </button>
          </div>

          {/* Interactive Map Visual Mockup */}
          <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 bg-sky-50 flex items-center justify-center">
            {/* Map Grid Pattern background */}
            <div className="absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

            {/* Simulated Roads */}
            <div className="absolute w-full h-4 bg-slate-300/80 rotate-12 top-12" />
            <div className="absolute h-full w-4 bg-slate-300/80 -rotate-45 left-20" />

            {/* Red Pin Badge */}
            <div className="relative z-10 flex flex-col items-center animate-bounce">
              <div className="bg-red-600 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
                <MapPin className="w-5 h-5 fill-white text-red-600" />
              </div>
              <span className="bg-slate-900/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow mt-1">
                {ticket.streetName}
              </span>
            </div>
          </div>

          {/* Location details bar */}
          <div className="bg-[#E0F2FE]/50 p-2.5 rounded-xl border border-sky-100 text-xs text-slate-700 font-medium flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#004D40] flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-800">{ticket.streetName}</div>
              <div className="text-[10px] text-slate-500">
                Industrial Zone Sector 4, Coordinates: 34.0522° N, 118.2437° W
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Reporter Details */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center flex-shrink-0">
            JD
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <User className="w-3.5 h-3.5 text-[#004D40]" />
              <span>John Doe (Anonymous Request: No)</span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">
              Verified Resident • 5 Previous Reports
            </div>
          </div>
        </div>

        {/* Row of 2 Metric Cards: Severity & Confidence */}
        <div className="grid grid-cols-2 gap-3">

          {/* Severity Card */}
          <div className="bg-red-50/90 rounded-2xl p-3.5 border border-red-200/70 shadow-sm">
            <div className="flex items-center gap-1 text-[10px] font-bold text-red-500 uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>SEVERITY</span>
            </div>
            <div className="text-xl font-extrabold text-red-700 mt-1">
              {ticket.severity}
            </div>
          </div>

          {/* Confidence Card */}
          <div className="bg-[#80E9D2]/30 rounded-2xl p-3.5 border border-teal-200/80 shadow-sm">
            <div className="flex items-center gap-1 text-[10px] font-bold text-[#004D40] uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>CONFIDENCE</span>
            </div>
            <div className="text-xl font-extrabold text-[#004D40] mt-1">
              {ticket.confidenceScore}%
            </div>
          </div>

        </div>

        {/* Card 5: Dark Gold AI Analysis Card matching screenshot */}
        <div className="bg-gradient-to-br from-[#78350F] to-[#451A03] text-amber-100 rounded-2xl p-4 shadow-md space-y-2 border border-amber-800/50 relative overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Analysis</span>
          </div>
          <p className="text-xs text-amber-100/90 leading-relaxed font-medium">
            {ticket.decisionReason}
          </p>
        </div>

        {/* Card 6: Actions Group */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2.5">
          <div className="text-xs font-bold text-slate-800">Actions</div>

          {/* Action 1: Mark as Resolved */}
          {currentStatus === 'Resolved' ? (
            <div className="w-full py-3 px-4 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center justify-center gap-2 border border-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Marked as Resolved</span>
            </div>
          ) : (
            <button
              onClick={handleResolve}
              className="w-full py-3.5 px-4 bg-[#004D40] hover:bg-[#00392B] text-white font-extrabold text-xs rounded-full flex items-center justify-center gap-2 shadow-md transition-all transform active:scale-[0.98]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>Mark as Resolved</span>
            </button>
          )}

          {/* Action 2: Dispatch Team */}
          {isDispatched ? (
            <div className="w-full py-3 px-4 bg-sky-50 text-sky-800 text-xs font-bold rounded-full flex items-center justify-center gap-2 border border-sky-300">
              <ShieldCheck className="w-4 h-4 text-sky-600" />
              <span>Patrol Team Dispatched to Location</span>
            </div>
          ) : (
            <button
              onClick={handleDispatch}
              className="w-full py-3.5 px-4 bg-white hover:bg-slate-50 border-2 border-[#004D40] text-[#004D40] font-extrabold text-xs rounded-full flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
            >
              <ShieldCheck className="w-4 h-4 text-[#004D40]" />
              <span>Dispatch Team</span>
            </button>
          )}

          {/* Action 3: Contact Reporter */}
          <button
            onClick={() => setShowContactModal(!showContactModal)}
            className="w-full py-3.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-extrabold text-xs rounded-full flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-slate-500" />
            <span>Contact Reporter</span>
          </button>

          {showContactModal && (
            <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 flex items-center justify-between">
              <span>📞 Reporter Mobile: <strong>+92 300 8765432</strong></span>
              <a href="tel:+923008765432" className="bg-[#004D40] text-white px-2.5 py-1 rounded-md font-bold text-[10px]">Call Now</a>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
