'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Info,
  CheckCircle2,
  PhoneCall,
  Search,
  ShieldAlert,
  Clock,
  MapPin,
  Send,
  Zap,
  Radio,
  Share2,
  Check,
  RefreshCw,
  XCircle,
  Megaphone,
  Bus,
  Filter
} from 'lucide-react';
import { DelayNotification, INITIAL_DELAY_NOTIFICATIONS, SAMPLE_BUS_ROUTES, BusRoute } from '@/lib/busData';

interface DelaysViewProps {
  onNavToTracking?: (busId?: string) => void;
  onNavToRoutes?: () => void;
}

export default function DelaysView({ onNavToTracking, onNavToRoutes }: DelaysViewProps) {
  const [alerts, setAlerts] = useState<DelayNotification[]>([
    ...INITIAL_DELAY_NOTIFICATIONS,
    {
      id: 'delay-104',
      routeNumber: 'Route 79',
      routeName: 'Colombo Fort ↔ Nuwara Eliya Express',
      severity: 'critical',
      delayMinutes: 60,
      reason: 'Landslide caution & mist near Gampola - Nuwara Eliya highway (A5). Single lane operational.',
      affectedArea: 'Ramboda Pass / A5 Highway',
      reportedTime: '5 mins ago',
      status: 'Active',
    },
    {
      id: 'cancel-105',
      routeNumber: 'EX 1-12',
      routeName: 'Kadawatha ↔ Matara Expressway',
      severity: 'critical',
      delayMinutes: 0,
      reason: 'CANCELLED: Bus engine breakdown at Kadawatha Interchange. Replacement bus dispatching from Maharagama Depot.',
      affectedArea: 'Outer Circular Expressway E02',
      reportedTime: '15 mins ago',
      status: 'Active',
    },
    {
      id: 'delay-106',
      routeNumber: 'Route 02',
      routeName: 'Colombo Fort ↔ Galle ↔ Matara',
      severity: 'warning',
      delayMinutes: 20,
      reason: 'Heavy coastal road traffic near Kalutara Bodhiya junction due to religious procession.',
      affectedArea: 'Kalutara Town A2 Road',
      reportedTime: '30 mins ago',
      status: 'Active',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  
  // SMS Subscription state
  const [phoneForAlerts, setPhoneForAlerts] = useState('');
  const [subscribedRoute, setSubscribedRoute] = useState('Route 01');
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  // User incident reporting form state
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportRouteNum, setReportRouteNum] = useState('Route 01');
  const [reportType, setReportType] = useState<'delay' | 'cancel' | 'breakdown'>('delay');
  const [reportLocation, setReportLocation] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Handle SMS subscription submit
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneForAlerts.trim()) return;
    setSubscribedSuccess(true);
    setTimeout(() => {
      setSubscribedSuccess(false);
      setPhoneForAlerts('');
    }, 4000);
  };

  // Handle user incident submission
  const handleUserReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportLocation.trim() || !reportDetails.trim()) return;

    const newAlert: DelayNotification = {
      id: `delay-user-${Date.now()}`,
      routeNumber: reportRouteNum,
      routeName: `${reportRouteNum} (Passenger Reported)`,
      severity: reportType === 'cancel' || reportType === 'breakdown' ? 'critical' : 'warning',
      delayMinutes: reportType === 'cancel' ? 0 : 25,
      reason: `${reportType === 'cancel' ? 'TRIP CANCELLED: ' : reportType === 'breakdown' ? 'BUS BREAKDOWN: ' : 'PASSENGER REPORTED DELAY: '}${reportDetails}`,
      affectedArea: reportLocation,
      reportedTime: 'Just now',
      status: 'Investigating',
    };

    setAlerts([newAlert, ...alerts]);
    setReportSubmitted(true);
    setTimeout(() => {
      setReportSubmitted(false);
      setShowReportForm(false);
      setReportLocation('');
      setReportDetails('');
    }, 3000);
  };

  const handleCopyAlert = (item: DelayNotification) => {
    const text = `[NTC BUS ALERT] ${item.routeNumber} - ${item.routeName}\nStatus: ${item.reason}\nAffected: ${item.affectedArea}\nTime: ${item.reportedTime}`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filtered alerts
  const filteredAlerts = alerts.filter((item) => {
    const matchesSearch =
      item.routeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.routeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.affectedArea.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSeverity = severityFilter === 'all' || item.severity === severityFilter;

    return matchesSearch && matchesSeverity;
  });

  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;
  const warningCount = alerts.filter((a) => a.severity === 'warning').length;

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8 px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-500/15 px-3.5 py-1.5 rounded-xl border border-amber-500/30 inline-flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-amber-400 animate-pulse" /> NTC Live Transit Control & Road Bulletins
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Delay & Cancellation Advisories
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Real-time road disruption alerts, expressway traffic bulletins, bus breakdown reports, and trip cancellation notices direct from National Transport Commission (NTC) Sri Lanka.
          </p>
        </div>

        {/* Quick Stats Grid Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Bulletins</span>
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-black text-white">{alerts.length} Advisories</p>
            <p className="text-xs text-slate-400">Live NTC control feed</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Critical Alerts</span>
              <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
                <XCircle className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-black text-rose-400">{criticalCount} Cancellations / Severe</p>
            <p className="text-xs text-slate-400">Requires immediate attention</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Minor Warnings</span>
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-black text-amber-300">{warningCount} Roadwork Delays</p>
            <p className="text-xs text-slate-400">10 to 30 mins extra travel time</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">NTC Hotline</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <PhoneCall className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xl font-black text-emerald-400">1955 / +94 11 258 1120</p>
            <p className="text-xs text-slate-400">24/7 Operations Room</p>
          </div>
        </div>

        {/* SMS Subscription Banner */}
        <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-sky-950 border border-indigo-700/60 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30 shrink-0">
                <BellRing className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Subscribe to Instant Mobile SMS Delay Alerts</h2>
                <p className="text-xs text-slate-300">Receive free SMS text notifications for your daily route before leaving home</p>
              </div>
            </div>

            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-xl border border-emerald-500/30 self-start md:self-auto">
              Free Service for Sri Lanka Commuters
            </span>
          </div>

          <form onSubmit={handleSubscribe} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-2">
            <div className="sm:col-span-4">
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Select Transit Route</label>
              <select
                value={subscribedRoute}
                onChange={(e) => setSubscribedRoute(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-sky-500"
              >
                <option value="Route 01">Route 01 (Colombo ↔ Kandy)</option>
                <option value="EX 1-01">EX 1-01 (Southern Expressway)</option>
                <option value="Route 15-1">Route 15-1 (Colombo ↔ Jaffna)</option>
                <option value="Route 79">Route 79 (Colombo ↔ Nuwara Eliya)</option>
                <option value="Route 02">Route 02 (Colombo ↔ Galle ↔ Matara)</option>
                <option value="EX 1-12">EX 1-12 (Kadawatha ↔ Matara)</option>
              </select>
            </div>

            <div className="sm:col-span-5">
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Mobile Phone Number</label>
              <input
                type="tel"
                required
                placeholder="+94 77 XXX XXXX or 077 XXX XXXX"
                value={phoneForAlerts}
                onChange={(e) => setPhoneForAlerts(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="sm:col-span-3 sm:self-end">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-md hover:scale-105 active:scale-95"
              >
                Subscribe SMS
              </button>
            </div>
          </form>

          {subscribedSuccess && (
            <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-xl text-xs font-bold text-emerald-400 flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Subscribed successfully! Instant SMS delay warnings enabled for {subscribedRoute}.
            </div>
          )}
        </div>

        {/* SEARCH, FILTERS & INCIDENT REPORT BUTTON */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by route (e.g. Route 01, EX 1-01), location, or reason (e.g. Landslide, Breakdown)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Severity Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto text-xs">
              <button
                onClick={() => setSeverityFilter('all')}
                className={`px-3 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                  severityFilter === 'all'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                All Advisories ({alerts.length})
              </button>

              <button
                onClick={() => setSeverityFilter('critical')}
                className={`px-3 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                  severityFilter === 'critical'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Cancellations ({criticalCount})
              </button>

              <button
                onClick={() => setSeverityFilter('warning')}
                className={`px-3 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                  severityFilter === 'warning'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                Delays ({warningCount})
              </button>
            </div>

            {/* User Incident Report Button */}
            <button
              onClick={() => setShowReportForm(!showReportForm)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shrink-0"
            >
              <Megaphone className="w-4 h-4" /> Report Delay
            </button>
          </div>

          {/* User Incident Report Accordion Form */}
          {showReportForm && (
            <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-amber-400" />
                  <h3 className="text-sm font-black text-white">Passenger Incident & Delay Report Form</h3>
                </div>
                <button
                  onClick={() => setShowReportForm(false)}
                  className="text-slate-400 hover:text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>

              <p className="text-xs text-slate-300">
                Noticed a bus breakdown, traffic jam, or trip cancellation? Submit a report for verification by NTC traffic control.
              </p>

              <form onSubmit={handleUserReportSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Route Number</label>
                  <select
                    value={reportRouteNum}
                    onChange={(e) => setReportRouteNum(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {SAMPLE_BUS_ROUTES.map((r) => (
                      <option key={r.id} value={`Route ${r.routeNumber}`}>
                        Route {r.routeNumber} ({r.fromCity} ↔ {r.toCity})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Incident Category</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="delay">Traffic Congestion / Delay</option>
                    <option value="cancel">Trip Cancellation</option>
                    <option value="breakdown">Bus Engine Breakdown</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Location / Affected Area</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kadugannawa Pass, Welipenna KM 44, Peradeniya"
                    value={reportLocation}
                    onChange={(e) => setReportLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Details & Remarks</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heavy rain, tree fell across road, single lane moving slow"
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReportForm(false)}
                    className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Report
                  </button>
                </div>
              </form>

              {reportSubmitted && (
                <div className="bg-emerald-950/60 border border-emerald-500/40 p-3 rounded-xl text-xs font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Thank you! Your incident report was broadcast to the NTC control feed.
                </div>
              )}
            </div>
          )}
        </div>

        {/* ACTIVE ADVISORIES & CANCELLATIONS LIST */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <h2 className="text-sm font-black uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> Active Road Bulletins ({filteredAlerts.length})
            </h2>

            <button
              onClick={() => {
                setSearchQuery('');
                setSeverityFilter('all');
              }}
              className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh Feed
            </button>
          </div>

          <div className="space-y-4">
            {filteredAlerts.map((item) => {
              const isCritical = item.severity === 'critical';
              const isWarning = item.severity === 'warning';

              return (
                <div
                  key={item.id}
                  className={`p-5 sm:p-6 rounded-3xl border transition-all duration-200 shadow-xl space-y-4 ${
                    isCritical
                      ? 'bg-rose-950/25 border-rose-800/80 hover:border-rose-600'
                      : isWarning
                      ? 'bg-amber-950/25 border-amber-800/80 hover:border-amber-600'
                      : 'bg-sky-950/25 border-sky-800/80 hover:border-sky-600'
                  }`}
                >
                  {/* Top Bar: Route Number & Time */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-black bg-slate-950 text-sky-300 px-3 py-1 rounded-xl border border-sky-500/30">
                        {item.routeNumber}
                      </span>

                      {isCritical ? (
                        <span className="text-[11px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-300 px-2.5 py-0.5 rounded-lg border border-rose-500/40 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5 shrink-0" /> Critical / Cancellation
                        </span>
                      ) : isWarning ? (
                        <span className="text-[11px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-lg border border-amber-500/40 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 shrink-0" /> Traffic / Roadwork Delay
                        </span>
                      ) : (
                        <span className="text-[11px] font-black uppercase tracking-wider bg-sky-500/20 text-sky-300 px-2.5 py-0.5 rounded-lg border border-sky-500/40 flex items-center gap-1">
                          <Info className="w-3.5 h-3.5 shrink-0" /> Info Bulletin
                        </span>
                      )}

                      <span className="text-[11px] font-bold text-slate-400 bg-slate-900/80 px-2.5 py-0.5 rounded-lg">
                        Status: {item.status}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-slate-400 shrink-0">
                      {item.reportedTime}
                    </span>
                  </div>

                  {/* Route Name & Reason */}
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                      <Bus className="w-4 h-4 text-slate-400 shrink-0" /> {item.routeName}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                      {item.reason}
                    </p>
                  </div>

                  {/* Location & Delay Impact Bar */}
                  <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400">Affected Location</p>
                        <p className="font-bold text-slate-200">{item.affectedArea}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 text-left sm:text-right">Estimated Delay Impact</p>
                        <p className={`font-black text-sm text-left sm:text-right ${isCritical ? 'text-rose-400' : 'text-amber-300'}`}>
                          {item.delayMinutes === 0 ? 'Trip Cancelled' : `+${item.delayMinutes} Minutes`}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons Footer */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-slate-800/60">
                    <div className="flex items-center gap-2">
                      {onNavToTracking && (
                        <button
                          onClick={() => onNavToTracking()}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 font-bold flex items-center gap-1.5 transition-colors"
                        >
                          <Zap className="w-3.5 h-3.5 text-amber-400" /> View Bus Radar
                        </button>
                      )}

                      {onNavToRoutes && (
                        <button
                          onClick={onNavToRoutes}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold flex items-center gap-1.5 transition-colors"
                        >
                          Find Alternate Bus
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => handleCopyAlert(item)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-bold flex items-center gap-1.5 transition-colors text-xs"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied Bulletin
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" /> Share Alert
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredAlerts.length === 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-base font-bold text-white">No Disruption Bulletins Found</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  All express bus routes matching your search query are currently operating under normal timetable conditions.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* NTC DISPATCH & POLICE HELPLINES */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <PhoneCall className="w-4 h-4 text-emerald-400" /> Emergency Transit & Highway Helplines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">NTC Command Hotline</p>
              <p className="text-xs font-black text-amber-400">1955</p>
              <p className="text-[11px] text-slate-400">National Transport Commission 24/7 hotline</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">Southern Expressway Emergency</p>
              <p className="text-xs font-black text-sky-400">1969</p>
              <p className="text-[11px] text-slate-400">Expressway Police Patrol & Breakdown Towing</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <p className="font-bold text-white">SLTB Central Operations</p>
              <p className="text-xs font-black text-emerald-400">+94 11 258 1120</p>
              <p className="text-[11px] text-slate-400">Bastian Mawatha MMC Central Depot</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
