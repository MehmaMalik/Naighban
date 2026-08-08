import React, { useState } from 'react';
import { ShieldCheck, AlertOctagon, CheckCircle2, MapPin, Clock, Filter, Search, ShieldAlert, Sparkles } from 'lucide-react';
import { getTickets, resolveTicket } from '../services/store';
import { AlertTicket, SeverityLevel } from '../types';

interface AuthorityDashboardScreenProps {
  onSelectTicket?: (id: string) => void;
}

export const AuthorityDashboardScreen: React.FC<AuthorityDashboardScreenProps> = ({ onSelectTicket }) => {
  const tickets = getTickets();
  const [filterStatus, setFilterStatus] = useState<'All' | 'Open' | 'Resolved'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleResolve = (id: string) => {
    resolveTicket(id);
  };

  const filteredTickets = tickets.filter((t) => {
    const matchesStatus = filterStatus === 'All' || t.status === filterStatus;
    const matchesSearch =
      t.streetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.urduLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const openTicketsCount = tickets.filter(t => t.status === 'Open').length;
  const highSeverityCount = tickets.filter(t => t.severity === 'High' && t.status === 'Open').length;

  return (
    <div className="space-y-4 pb-10">

      {/* Authority Control Banner */}
      <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-lg border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              <span>Authority Action Center</span>
              <span className="text-[10px] bg-red-500/30 text-red-300 font-extrabold px-2 py-0.5 rounded-full border border-red-500/40">
                LIVE DISPATCH
              </span>
            </h2>
            <p className="text-[11px] text-slate-400">
              Civic Guardian Emergency Tickets & Real-Time Hazard Resolution
            </p>
          </div>
        </div>
      </div>

      {/* Quick Metrics Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">Pending Open Tickets</div>
            <div className="text-2xl font-extrabold text-slate-800">{openTicketsCount}</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
            ⚠️
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400">High Risk Hazards</div>
            <div className="text-2xl font-extrabold text-red-600">{highSeverityCount}</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold text-xs">
            🚨
          </div>
        </div>
      </div>

      {/* Search & Filter Header */}
      <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search tickets by street, hazard, or Taqreer #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#004D40] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-500 text-[11px]">Filter:</span>
          </div>

          <div className="flex gap-1">
            {(['All', 'Open', 'Resolved'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === status
                    ? 'bg-[#004D40] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ticket List Header */}
      <div className="flex items-center justify-between px-1 pt-1">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Alert Tickets ({filteredTickets.length}) • Sorted by Severity
        </h3>
        <span className="text-[10px] text-slate-400 font-semibold">Auto-Synced</span>
      </div>

      {/* Tickets List */}
      {filteredTickets.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl text-center border border-slate-100 text-slate-500 text-xs">
          No alert tickets match the current filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTickets.map((ticket) => {
            const isResolved = ticket.status === 'Resolved';

            return (
              <div
                key={ticket.id}
                className={`bg-white rounded-2xl p-4 border transition-all shadow-sm ${
                  isResolved
                    ? 'border-emerald-200 bg-emerald-50/20 opacity-80'
                    : ticket.severity === 'High'
                    ? 'border-red-200 shadow-hazard'
                    : 'border-slate-100'
                }`}
              >
                {/* Card Top Row: Taqreer Label + Severity Badge */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5 mb-2.5">
                  <div
                    onClick={() => onSelectTicket?.(ticket.id)}
                    className="cursor-pointer group"
                  >
                    {/* Both Taqreer & Ticket Urdu/English Label */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#004D40] bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200/60 group-hover:bg-teal-100 transition-colors">
                        {ticket.urduLabel}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isResolved
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-red-100 text-red-800 border border-red-300 animate-pulse'
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-800 mt-1 group-hover:text-[#004D40] transition-colors">{ticket.category}</h4>
                  </div>

                  {/* Severity Badge */}
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-xl ${
                        ticket.severity === 'High'
                          ? 'bg-red-600 text-white shadow-sm'
                          : ticket.severity === 'Medium'
                          ? 'bg-amber-500 text-white shadow-sm'
                          : 'bg-slate-600 text-white'
                      }`}
                    >
                      {ticket.severity === 'High' && '🚨'}
                      {ticket.severity} Severity
                    </span>
                    <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {ticket.confidenceScore}% AI Confidence
                    </div>
                  </div>
                </div>

                {/* Location & Time */}
                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium mb-2.5">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span className="font-semibold text-slate-800">{ticket.streetName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(ticket.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-700 leading-relaxed mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-medium">
                  {ticket.description}
                </p>

                {/* Decision Reason */}
                <div className="bg-slate-100/70 p-2.5 rounded-xl text-[11px] text-slate-600 mb-3 border border-slate-200/50">
                  <span className="font-bold text-slate-800">System AI Reason:</span> {ticket.decisionReason}
                </div>

                {/* Resolve Action Button */}
                <div className="pt-1 flex items-center justify-between">
                  {isResolved ? (
                    <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold bg-emerald-100 px-3 py-2 rounded-xl w-full justify-center border border-emerald-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Ticket Resolved by Civic Authority (حل شدہ)</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleResolve(ticket.id)}
                      className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all transform active:scale-[0.98]"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark Resolved (حل شدہ مارک کریں)</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
