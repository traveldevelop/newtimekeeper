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
}

export default function RouteCard({ bus, onSelectBook, onSelectTrack, onSelectTimetable }: RouteCardProps) {
  const { t } = useLanguage();
  const [showStopsModal, setShowStopsModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);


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
      <div className="bg-[#0f172a] border border-slate-800 hover:border-sky-500/40 rounded-2xl p-4 sm:p-5 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden w-full">
        {/* Top Header Row */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-black bg-blue-600 text-white px-2.5 py-1 rounded-lg shadow-sm">
                {bus.routeNumber}
              </span>

              {bus.highway ? (
                <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-400 fill-amber-400" /> Expressway
                </span>
              ) : (
                <span className="text-[11px] font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded-lg border border-slate-700">
                  Main Trunk
                </span>
              )}
            </div>

            {/* Header Right Tools & Rating */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setShowShareModal(true)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-400 hover:text-sky-300 border border-slate-800 hover:border-sky-500/40 transition-colors flex items-center justify-center shrink-0"
                title="Share Bus Schedule"
                id={`share-bus-${bus.id}`}
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setShowStopsModal(true)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-center shrink-0"
                title="View Stopover Schedule & Fares"
                id={`stops-bus-${bus.id}`}
              >
                <Info className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-1 text-xs font-black text-amber-300 bg-slate-900/90 px-2 py-1 rounded-lg border border-slate-800">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{bus.rating}</span>
              </div>
            </div>
          </div>

          {/* Operator Badge Line */}
          <div className="mb-2">
            <span
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border inline-block ${
                bus.operatorType === 'SLTB'
                  ? 'bg-rose-950/80 text-rose-300 border-rose-800/60'
                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60'
              }`}
            >
              {bus.operatorType} Service
            </span>
          </div>

          {/* Title & Operator Subtitle */}
          <h3 className="text-base font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors line-clamp-1">
            {bus.title}
          </h3>
          <p className="text-[11px] text-slate-400 font-medium mb-3 line-clamp-1">
            {bus.operator} • {bus.busModel}
          </p>

          {/* Time & Journey Route visual Box */}
          <div className="bg-[#090d16] rounded-xl p-3 border border-slate-800/90 mb-3.5 grid grid-cols-12 items-center gap-1">
            {/* Origin */}
            <div className="col-span-4 space-y-0.5">
              <p className="text-lg font-black text-white tracking-tight">{bus.departureTime}</p>
              <p className="text-xs font-bold text-sky-400 truncate">{bus.fromCity}</p>
              <p className="text-[10px] text-slate-400 truncate">{bus.fromTerminal.split(' ')[0]}</p>
            </div>

            {/* Journey Line Duration */}
            <div className="col-span-4 flex flex-col items-center justify-center space-y-0.5">
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" /> {bus.duration}
              </span>
              <div className="w-full flex items-center justify-center gap-1 my-0.5 px-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <div className="h-[2px] w-full bg-emerald-500/70" />
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              </div>
              <button
                type="button"
                onClick={() => setShowStopsModal(true)}
                className="text-[10px] font-semibold text-sky-400 hover:text-sky-300 text-center transition-colors flex items-center justify-center gap-0.5 group/stops"
                title="View stopover stages and fares"
              >
                <Info className="w-2.5 h-2.5 text-sky-400 group-hover/stops:scale-110 transition-transform" />
                <span className="underline decoration-sky-500/40">{bus.stops.length} Stops</span>
              </button>
            </div>

            {/* Destination */}
            <div className="col-span-4 text-right space-y-0.5">
              <p className="text-lg font-black text-white tracking-tight">{bus.arrivalTime}</p>
              <p className="text-xs font-bold text-emerald-400 truncate">{bus.toCity}</p>
              <p className="text-[10px] text-slate-400 truncate">{bus.toTerminal.split(' ')[0]}</p>
            </div>
          </div>

          {/* Amenities Badges & Expand Toggle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3.5 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5">
              {bus.amenities.slice(0, 3).map((amenity) => (
                <span
                  key={amenity}
                  className="bg-slate-900/90 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-800 font-medium text-[10px]"
                >
                  {amenity}
                </span>
              ))}
              {bus.amenities.length > 3 && (
                <span className="text-slate-400 font-semibold text-[10px] px-1">
                  +{bus.amenities.length - 3}
                </span>
              )}
            </div>

            {/* Expand / Collapse Button */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[11px] font-bold text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 px-2.5 py-1 rounded-lg border border-sky-500/20 transition-all flex items-center gap-1 shrink-0 ml-auto"
              title={isExpanded ? 'Collapse extra details' : 'Expand operator contact & station stops'}
              id={`toggle-expand-bus-${bus.id}`}
            >
              <span>{isExpanded ? 'Less Details' : 'More Details'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-sky-400 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Animated Expandable Details Section */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden mb-3.5 border-t border-slate-800/80 pt-3 space-y-3"
              >
                {/* Operator Contact & Depot Info */}
                <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/80">
                    <span className="font-extrabold text-slate-300 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-400" /> Operator Info
                    </span>
                    <span className="font-mono text-[10px] font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                      Reg: {bus.busNumber}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <p className="text-slate-400 text-[10px]">Depot / Company</p>
                      <p className="font-bold text-slate-200 truncate">{bus.operator}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-[10px]">Bus Model</p>
                      <p className="font-bold text-slate-200 truncate">{bus.busModel}</p>
                    </div>
                  </div>

                  <div className="pt-1.5 border-t border-slate-800/60 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="font-medium">
                        {bus.operatorType === 'SLTB' ? 'SLTB Hotline: 1955' : 'Operator Direct: 0112-587-313'}
                      </span>
                    </div>
                    <a
                      href={bus.operatorType === 'SLTB' ? 'tel:1955' : 'tel:0112587313'}
                      className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30 transition-colors"
                    >
                      Call Operator
                    </a>
                  </div>
                </div>

                {/* Specific Station Stops Quick List */}
                <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/80">
                    <span className="font-extrabold text-slate-300 uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Key Station Stops ({bus.stops.length})
                    </span>
                    <button
                      onClick={() => setShowStopsModal(true)}
                      className="text-[10px] font-bold text-sky-400 hover:underline"
                    >
                      Full Schedule
                    </button>
                  </div>

                  {/* Compact Stops Preview */}
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1 text-[11px] scrollbar-thin">
                    {bus.stops.map((stop, i) => (
                      <div
                        key={stop.stopName + i}
                        className="flex items-center justify-between bg-slate-950/60 p-1.5 rounded-lg border border-slate-800/60"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                          <span className="font-bold text-slate-200 truncate">{stop.city}</span>
                          <span className="text-[10px] text-slate-400 truncate hidden sm:inline">
                            ({stop.stopName})
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] font-bold text-emerald-400">{stop.time}</span>
                          <span className="text-[10px] text-slate-400">{stop.stageFareLKR} LKR</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live GPS Track Button if Tracked */}
                {bus.isLiveTracked && (
                  <button
                    onClick={() => onSelectTrack(bus)}
                    className="w-full py-2 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span>Track Real-Time GPS Location on Map</span>
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Pricing & Action Section */}
        <div className="pt-3.5 border-t border-slate-800/80 space-y-3">
          {/* Row 1: Fare & Seat Availability */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block leading-tight">
                {t('farePerSeat')}
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-xs font-black text-sky-400">LKR</span>
                <span className="text-lg font-black text-white tracking-tight">
                  {bus.priceLKR.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">/ adult</span>
              </div>
            </div>

            <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 whitespace-nowrap shrink-0">
              {bus.availableSeats} {t('seatsLeft')}
            </span>
          </div>

          {/* Row 2: Action Buttons in Clean Grid */}
          <div className="grid grid-cols-2 gap-2">
            {onSelectTimetable ? (
              <>
                <button
                  onClick={() => onSelectTimetable(bus)}
                  className="w-full py-2.5 px-2 rounded-xl bg-sky-600/20 hover:bg-sky-500/30 text-sky-300 font-extrabold text-xs border border-sky-500/30 hover:border-sky-400 transition-all flex items-center justify-center gap-1.5 text-center min-w-0"
                  title="View Full Timetable & Map"
                  id={`view-times-bus-${bus.id}`}
                >
                  <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span className="truncate">{t('viewTimetable').toUpperCase()}</span>
                </button>

                <button
                  onClick={() => onSelectBook(bus)}
                  className="w-full py-2.5 px-2 rounded-xl bg-[#00c88c] hover:bg-[#00b07b] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5 text-center min-w-0"
                  id={`book-bus-${bus.id}`}
                >
                  <Ticket className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t('bookNow').toUpperCase()}</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => onSelectBook(bus)}
                className="col-span-2 w-full py-2.5 px-3 rounded-xl bg-[#00c88c] hover:bg-[#00b07b] text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5 text-center"
                id={`book-bus-${bus.id}`}
              >
                <Ticket className="w-4 h-4 shrink-0" />
                <span>{t('bookNow').toUpperCase()}</span>
              </button>
            )}
          </div>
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
    <div className="bg-[#0f172a] border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col justify-between animate-pulse overflow-hidden w-full h-[360px] pointer-events-none select-none">
      {/* Top Header Row Skeleton */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-16 bg-slate-800/90 rounded-lg" />
            <div className="h-5 w-20 bg-slate-800/70 rounded-lg" />
          </div>
          <div className="flex items-center gap-1">
            <div className="h-6 w-6 bg-slate-800/80 rounded-lg" />
            <div className="h-6 w-6 bg-slate-800/80 rounded-lg" />
            <div className="h-6 w-10 bg-slate-800/90 rounded-lg" />
          </div>
        </div>

        {/* Title & Operator Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-5 w-4/5 bg-slate-800 rounded-md" />
          <div className="h-3.5 w-3/5 bg-slate-800/60 rounded-md" />
        </div>

        {/* Time Schedule Box Skeleton */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5 mb-3.5 flex items-center justify-between">
          <div className="space-y-1.5">
            <div className="h-6 w-16 bg-slate-800 rounded" />
            <div className="h-3 w-14 bg-slate-800/60 rounded" />
          </div>
          <div className="flex flex-col items-center gap-1.5 px-2">
            <div className="h-3 w-12 bg-slate-800/80 rounded" />
            <div className="h-1.5 w-16 bg-slate-800 rounded-full" />
            <div className="h-3 w-14 bg-slate-800/60 rounded" />
          </div>
          <div className="space-y-1.5 text-right flex flex-col items-end">
            <div className="h-6 w-16 bg-slate-800 rounded" />
            <div className="h-3 w-14 bg-slate-800/60 rounded" />
          </div>
        </div>

        {/* Amenities Skeleton */}
        <div className="flex items-center justify-between gap-1.5 mb-3.5">
          <div className="flex items-center gap-1.5">
            <div className="h-4 w-16 bg-slate-800/80 rounded-lg" />
            <div className="h-4 w-20 bg-slate-800/80 rounded-lg" />
            <div className="h-4 w-14 bg-slate-800/60 rounded-lg" />
          </div>
          <div className="h-5 w-20 bg-slate-800/90 rounded-lg ml-auto" />
        </div>
      </div>

      {/* Bottom Pricing & Action Buttons Skeleton */}
      <div className="border-t border-slate-800/80 pt-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-5 w-28 bg-slate-800 rounded" />
          <div className="h-5 w-20 bg-slate-800/80 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 w-full bg-slate-800/80 rounded-xl" />
          <div className="h-9 w-full bg-slate-800/90 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
