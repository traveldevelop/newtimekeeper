'use client';

import React, { useState } from 'react';
import {
  Bus,
  Clock,
  MapPin,
  Star,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Wifi,
  Zap,
  Ticket,
  Navigation,
  Info,
  Calendar,
  Layers,
  X,
  Share2,
  Copy,
  Check,
  ExternalLink,
  MessageCircle,
  Send,
  PhoneCall,
  Building2,
  BusFront,
  Radio,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BusRoute } from '@/lib/busData';
import { useLanguage } from '@/lib/LanguageContext';

interface RouteCardProps {
  bus: BusRoute;
  onSelectBook: (bus: BusRoute) => void;
  onSelectTrack: (bus: BusRoute) => void;
  onSelectTimetable?: (bus: BusRoute) => void;
  isLoading?: boolean;
}

export default function RouteCard({ bus, onSelectBook, onSelectTrack, onSelectTimetable, isLoading }: RouteCardProps) {
  const { t } = useLanguage();
  const [showStopsModal, setShowStopsModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  if (isLoading) {
    return <RouteCardSkeleton />;
  }


  const getRouteBusCount = (routeNum: string) => {
    if (routeNum.includes('EX')) return 16;
    if (routeNum === '01') return 34;
    if (routeNum === '02') return 28;
    if (routeNum === '08') return 18;
    if (routeNum === '15') return 24;
    if (routeNum === '32') return 16;
    if (routeNum === '48') return 14;
    if (routeNum === '99') return 22;
    const num = parseInt(routeNum.replace(/\D/g, ''), 10) || 12;
    return (num % 18) + 10;
  };

  const getDeepLink = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${window.location.pathname}?busId=${bus.id}`;
    }
    return `https://lankaexpress.lk/?busId=${bus.id}`;
  };

  const handleCopyLink = () => {
    const link = getDeepLink();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareTitle = `🚌 Route ${bus.routeNumber}: ${bus.fromCity} to ${bus.toCity} (${bus.title})`;
  const shareSummary = `Check out this Sri Lanka bus schedule:\n🚌 Route ${bus.routeNumber} (${bus.fromCity} ↔ ${bus.toCity})\n⏰ Departure: ${bus.departureTime} | Arrival: ${bus.arrivalTime}\n💰 Fare: LKR ${bus.priceLKR.toLocaleString()} | Operator: ${bus.operator}\n\nBook seat reservations or track live location here:`;

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`${shareSummary}\n${getDeepLink()}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleTelegramShare = () => {
    const url = encodeURIComponent(getDeepLink());
    const text = encodeURIComponent(shareSummary);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: `${shareSummary}\n`,
          url: getDeepLink(),
        });
      } catch {
        // Fallback or user canceled
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <>
      <div className="bg-[#0f172a] border border-slate-800 hover:border-sky-500/50 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden w-full">
        {/* Top Header Row */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black bg-blue-600 text-white px-3 py-1 rounded-lg shadow-sm">
                Route {bus.routeNumber}
              </span>

              {bus.highway && (
                <span className="text-xs font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Expressway
                </span>
              )}
            </div>

            {/* Header Right: Number of Buses on Route */}
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-300 bg-sky-500/10 px-3 py-1 rounded-lg border border-sky-500/25 shrink-0">
              <Bus className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>{getRouteBusCount(bus.routeNumber)} Buses in Route</span>
            </div>
          </div>

          {/* Title - Clean Route Direction */}
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors line-clamp-1 mb-4">
            {bus.fromCity} ↔ {bus.toCity}
          </h3>

          {/* First & Last Bus Times, Number of Trips & Duration Box */}
          <div className="bg-[#090d16] rounded-2xl p-4 border border-slate-800/90 mb-4 grid grid-cols-3 items-center gap-2 text-center">
            {/* First Bus */}
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">FIRST BUS</p>
              <p className="text-base sm:text-lg font-black text-sky-400 tracking-tight">{bus.departureTime || '05:00 AM'}</p>
            </div>

            {/* Daily Trips & Duration */}
            <div className="flex flex-col items-center justify-center space-y-1 border-x border-slate-800/80 px-2">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">DAILY TRIPS</p>
              <p className="text-xs sm:text-sm font-black text-indigo-300 tracking-tight whitespace-nowrap">17 Scheduled</p>
              <span className="text-[11px] font-semibold text-slate-400 flex items-center justify-center gap-1">
                <Clock className="w-3 h-3 text-slate-400 shrink-0" /> {bus.duration}
              </span>
            </div>

            {/* Last Bus */}
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">LAST BUS</p>
              <p className="text-base sm:text-lg font-black text-amber-400 tracking-tight">10:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Pricing & Action Section */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3.5">
          {/* Row 1: Fare Amount & Stage Stops Button */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block leading-tight">
                FARE / SEAT
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-xs font-black text-sky-400">LKR</span>
                <span className="text-xl font-black text-white tracking-tight">
                  {bus.priceLKR.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">/ adult</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowStopsModal(true)}
              className="text-xs font-bold text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 px-3 py-1.5 rounded-xl border border-sky-500/20 transition-all flex items-center gap-1.5"
              id={`stops-btn-${bus.id}`}
            >
              <Info className="w-3.5 h-3.5 text-sky-400" />
              <span>{bus.stops.length} Stage Stops</span>
            </button>
          </div>

          {/* Row 2: Full-Width View Timetable & Map Button */}
          <button
            onClick={() => (onSelectTimetable ? onSelectTimetable(bus) : onSelectBook(bus))}
            className="w-full py-3.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-950/50 transition-all flex items-center justify-center gap-2 text-center"
            title="View Full Timetable & Map"
            id={`view-times-bus-${bus.id}`}
          >
            <Clock className="w-4 h-4 text-white shrink-0" />
            <span>VIEW FULL TIMETABLE & ROUTE MAP</span>
          </button>
        </div>
      </div>

      {/* Share Bus Schedule Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-md w-full shadow-2xl relative text-white space-y-5"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      Share Schedule
                    </span>
                    <h3 className="text-base font-black text-white">Route {bus.routeNumber}</h3>
                  </div>
                </div>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Schedule Quick Preview Card */}
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-sky-300 bg-sky-950 px-2.5 py-0.5 rounded-md border border-sky-800/60">
                    {bus.routeNumber}
                  </span>
                  <span className="text-xs font-bold text-amber-300">
                    LKR {bus.priceLKR.toLocaleString()} / seat
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white line-clamp-1">{bus.title}</h4>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span>{bus.fromCity} → {bus.toCity}</span>
                  <span className="font-mono text-emerald-400 font-bold">{bus.departureTime}</span>
                </div>
                <p className="text-[11px] text-slate-500">{bus.operator} • {bus.busModel}</p>
              </div>

              {/* Copy Deep Link Box */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                  <span>Direct Deep Link</span>
                  {copied && (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied to clipboard!
                    </span>
                  )}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={getDeepLink()}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none focus:border-sky-500 select-all"
                  />
                  <button
                    onClick={handleCopyLink}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 border ${
                      copied
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-sky-600 hover:bg-sky-500 text-white border-sky-500 shadow-lg shadow-sky-950/50'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Messaging Apps Direct Sharing Buttons */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold text-slate-400">Quick Share via Messaging Apps:</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={handleWhatsAppShare}
                    className="p-3 rounded-2xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-extrabold flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/20" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={handleTelegramShare}
                    className="p-3 rounded-2xl bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/40 text-xs font-extrabold flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4 text-sky-400" />
                    <span>Telegram</span>
                  </button>
                </div>

                {typeof navigator !== 'undefined' && 'share' in navigator && (
                  <button
                    onClick={handleNativeShare}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-colors mt-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                    <span>More Sharing Options (System)</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stopovers Schedule Timetable Modal */}
      <AnimatePresence>
        {showStopsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto space-y-4 shadow-2xl relative text-white"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-bold text-sky-400 bg-sky-500/20 px-2 py-0.5 rounded border border-sky-500/30">
                    {bus.routeNumber} Stage Schedule
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1">{bus.title}</h3>
                </div>
                <button
                  onClick={() => setShowStopsModal(false)}
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-slate-400 font-medium">
                  Official NTC stopover stages, estimated arrival times, and stage fares for this route:
                </p>

                <div className="relative pl-6 space-y-4 border-l-2 border-sky-500/40 my-4">
                  {bus.stops.map((stop, idx) => (
                    <div key={stop.stopName} className="relative">
                      <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-slate-900 shadow" />
                      <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/80">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-white">{stop.city}</span>
                          <span className="text-xs font-mono font-bold text-emerald-400">{stop.time}</span>
                        </div>
                        <p className="text-xs text-slate-400">{stop.stopName}</p>
                        <p className="text-[11px] text-slate-500 mt-1">
                          Stage Fare from origin: <span className="text-slate-300 font-semibold">{stop.stageFareLKR} LKR</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setShowStopsModal(false);
                    onSelectBook(bus);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase"
                >
                  Proceed to Book Seats ({bus.priceLKR} LKR)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export function RouteCardSkeleton() {
  return (
    <div className="relative bg-[#0f172a] border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col justify-between overflow-hidden w-full h-[360px] pointer-events-none select-none transition-all">
      {/* Subtle Sweeping Shimmer Animation */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-sky-400/10 via-white/10 to-transparent z-10 pointer-events-none" />

      {/* Top Section */}
      <div className="space-y-3.5">
        {/* Header Badges & Rating Skeleton */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-20 bg-slate-800/90 rounded-lg animate-pulse" />
            <div className="h-5 w-24 bg-sky-950/60 border border-sky-800/30 rounded-lg animate-pulse" />
          </div>
          <div className="flex items-center gap-1">
            <div className="h-6 w-6 bg-slate-800/80 rounded-lg animate-pulse" />
            <div className="h-6 w-6 bg-slate-800/80 rounded-lg animate-pulse" />
            <div className="h-6 w-11 bg-slate-800/90 rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Title & Operator Skeleton */}
        <div className="space-y-2">
          <div className="h-5 w-4/5 bg-slate-800/90 rounded-md animate-pulse" />
          <div className="h-3.5 w-3/5 bg-slate-800/60 rounded-md animate-pulse" />
        </div>

        {/* Schedule Time Container Skeleton */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 flex items-center justify-between shadow-inner">
          <div className="space-y-1">
            <div className="h-6 w-16 bg-slate-800/90 rounded animate-pulse" />
            <div className="h-3 w-14 bg-slate-800/60 rounded animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <div className="h-3 w-12 bg-slate-800/80 rounded animate-pulse" />
            <div className="h-1.5 w-16 bg-slate-800/90 rounded-full animate-pulse" />
            <div className="h-3 w-14 bg-slate-800/60 rounded animate-pulse" />
          </div>
          <div className="space-y-1 text-right flex flex-col items-end">
            <div className="h-6 w-16 bg-slate-800/90 rounded animate-pulse" />
            <div className="h-3 w-14 bg-slate-800/60 rounded animate-pulse" />
          </div>
        </div>

        {/* Amenities & Availability Pill Skeleton */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-14 bg-slate-800/80 rounded-md animate-pulse" />
            <div className="h-4 w-16 bg-slate-800/80 rounded-md animate-pulse" />
            <div className="h-4 w-12 bg-slate-800/60 rounded-md animate-pulse" />
          </div>
          <div className="h-5 w-24 bg-emerald-950/40 border border-emerald-800/30 rounded-lg animate-pulse" />
        </div>
      </div>

      {/* Bottom Pricing & CTA Skeleton */}
      <div className="border-t border-slate-800/80 pt-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="h-5 w-28 bg-slate-800/90 rounded animate-pulse" />
          <div className="h-5 w-20 bg-slate-800/70 rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 w-full bg-slate-800/80 rounded-xl animate-pulse" />
          <div className="h-9 w-full bg-slate-800/90 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

