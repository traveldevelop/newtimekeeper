'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bus,
  Clock,
  MapPin,
  Ticket,
  Navigation,
  Star,
  ShieldCheck,
  Zap,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BusRoute, SAMPLE_BUS_ROUTES } from '@/lib/busData';

export interface RouteSlideItem {
  id: string;
  routeNumber: string;
  routeName: string;
  fromCity: string;
  toCity: string;
  operator: string;
  operatorType: 'SLTB' | 'Private';
  busModel: string;
  imageUrl: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  fareLKR: number;
  highway: boolean;
  busTypeTag: string;
  matchedBus: BusRoute;
}

// Map each sample bus route to an explicit bus photo
const ROUTE_WISE_SLIDES: RouteSlideItem[] = [
  {
    id: 'route-slide-1',
    routeNumber: 'EX 1-01',
    routeName: 'Southern Expressway Highway Super Luxury',
    fromCity: 'Colombo (Makumbura MMC)',
    toCity: 'Galle Fort Terminal',
    operator: 'Southern Expressway Transit',
    operatorType: 'Private',
    busModel: 'Volvo B7R Air-Conditioned Coach',
    imageUrl: '/images/sri_lanka_luxury_bus.jpg',
    departureTime: '06:30 AM',
    arrivalTime: '07:45 AM',
    duration: '1h 15m',
    fareLKR: 1450,
    highway: true,
    busTypeTag: 'Expressway Super Luxury',
    matchedBus: SAMPLE_BUS_ROUTES[0],
  },
  {
    id: 'route-slide-2',
    routeNumber: 'Route 01',
    routeName: 'Colombo Fort ↔ Kandy Intercity AC Express',
    fromCity: 'Colombo (Bastian Mawatha)',
    toCity: 'Kandy (Goods Shed Stand)',
    operator: 'SLTB Central Expressway Division',
    operatorType: 'SLTB',
    busModel: 'Ashok Leyland Viking AC Coach',
    imageUrl: '/images/sri_lanka_express_bus_1785162593922.jpg',
    departureTime: '07:30 AM',
    arrivalTime: '10:45 AM',
    duration: '3h 15m',
    fareLKR: 980,
    highway: false,
    busTypeTag: 'Intercity AC SLTB',
    matchedBus: SAMPLE_BUS_ROUTES[2],
  },
  {
    id: 'route-slide-3',
    routeNumber: 'Route 79',
    routeName: 'Colombo Fort ↔ Nuwara Eliya Hill Country Pass',
    fromCity: 'Colombo Fort Stand',
    toCity: 'Nuwara Eliya Town Stand',
    operator: 'Hill Country Express Transit',
    operatorType: 'Private',
    busModel: 'Isuzu Journey Mountain Specialist',
    imageUrl: '/images/sri_lanka_mountain_bus_1785162610541.jpg',
    departureTime: '06:00 AM',
    arrivalTime: '11:30 AM',
    duration: '5h 30m',
    fareLKR: 1850,
    highway: false,
    busTypeTag: 'Scenic Hill Country Express',
    matchedBus: SAMPLE_BUS_ROUTES[4],
  },
  {
    id: 'route-slide-4',
    routeNumber: 'Route 15-1',
    routeName: 'A9 Northern Express Colombo ↔ Jaffna Night Sleeper',
    fromCity: 'Colombo Fort Stand 06',
    toCity: 'Jaffna Central Station',
    operator: 'Northern Highway Express Lines',
    operatorType: 'Private',
    busModel: 'Volvo B11R Multi-Axle Sleeper-Seater',
    imageUrl: '/images/sri_lanka_night_coach.jpg',
    departureTime: '08:30 PM',
    arrivalTime: '04:15 AM',
    duration: '7h 45m',
    fareLKR: 3200,
    highway: true,
    busTypeTag: 'Overnight Long-Distance Sleeper',
    matchedBus: SAMPLE_BUS_ROUTES[3],
  },
  {
    id: 'route-slide-5',
    routeNumber: 'Route 02',
    routeName: 'Colombo ↔ Galle & Matara SLTB Red Bus Trunk',
    fromCity: 'Colombo Fort Central',
    toCity: 'Matara Bus Stand',
    operator: 'Sri Lanka Transport Board (SLTB Southern)',
    operatorType: 'SLTB',
    busModel: 'Iconic Ashok Leyland Red Intercity Bus',
    imageUrl: '/images/sltb_red_bus.jpg',
    departureTime: '05:30 AM',
    arrivalTime: '09:15 AM',
    duration: '3h 45m',
    fareLKR: 520,
    highway: false,
    busTypeTag: 'SLTB National Red Bus',
    matchedBus: SAMPLE_BUS_ROUTES[1] || SAMPLE_BUS_ROUTES[0],
  },
  {
    id: 'route-slide-6',
    routeNumber: 'Route 49',
    routeName: 'Kandy ↔ Trincomalee Provincial AC Express',
    fromCity: 'Kandy Clock Tower Stand',
    toCity: 'Trincomalee Bus Stand',
    operator: 'Eastern Provincial Express',
    operatorType: 'Private',
    busModel: 'Isuzu Intercity Express Coach',
    imageUrl: '/images/sri_lanka_provincial_bus.jpg',
    departureTime: '07:00 AM',
    arrivalTime: '11:15 AM',
    duration: '4h 15m',
    fareLKR: 1250,
    highway: false,
    busTypeTag: 'Provincial Semi-Luxury Express',
    matchedBus: SAMPLE_BUS_ROUTES[5] || SAMPLE_BUS_ROUTES[0],
  },
];

interface RouteSlideDefinition {
  id: string;
  routeNumber: string;
  routeName: string;
  fromCity: string;
  toCity: string;
  operator: string;
  operatorType: 'SLTB' | 'Private';
  busModel: string;
  imageUrl: string;
  durationMinutes: number;
  durationText: string;
  offsetMinutesFromNow: number;
  fareLKR: number;
  highway: boolean;
  busTypeTag: string;
  matchedBus: BusRoute;
}

// Map each sample bus route to an explicit bus photo with departure offset within next 2 hours
const BASE_ROUTE_SLIDES: RouteSlideDefinition[] = [
  {
    id: 'route-slide-1',
    routeNumber: 'EX 1-01',
    routeName: 'Southern Expressway Highway Super Luxury',
    fromCity: 'Colombo (Makumbura MMC)',
    toCity: 'Galle Fort Terminal',
    operator: 'Southern Expressway Transit',
    operatorType: 'Private',
    busModel: 'Volvo B7R Air-Conditioned Coach',
    imageUrl: '/images/sri_lanka_luxury_bus.jpg',
    durationMinutes: 75,
    durationText: '1h 15m',
    offsetMinutesFromNow: 15,
    fareLKR: 1450,
    highway: true,
    busTypeTag: 'Expressway Super Luxury',
    matchedBus: SAMPLE_BUS_ROUTES[0],
  },
  {
    id: 'route-slide-2',
    routeNumber: 'Route 01',
    routeName: 'Colombo Fort ↔ Kandy Intercity AC Express',
    fromCity: 'Colombo (Bastian Mawatha)',
    toCity: 'Kandy (Goods Shed Stand)',
    operator: 'SLTB Central Expressway Division',
    operatorType: 'SLTB',
    busModel: 'Ashok Leyland Viking AC Coach',
    imageUrl: '/images/sri_lanka_express_bus_1785162593922.jpg',
    durationMinutes: 195,
    durationText: '3h 15m',
    offsetMinutesFromNow: 35,
    fareLKR: 980,
    highway: false,
    busTypeTag: 'Intercity AC SLTB',
    matchedBus: SAMPLE_BUS_ROUTES[2],
  },
  {
    id: 'route-slide-3',
    routeNumber: 'Route 79',
    routeName: 'Colombo Fort ↔ Nuwara Eliya Hill Country Pass',
    fromCity: 'Colombo Fort Stand',
    toCity: 'Nuwara Eliya Town Stand',
    operator: 'Hill Country Express Transit',
    operatorType: 'Private',
    busModel: 'Isuzu Journey Mountain Specialist',
    imageUrl: '/images/sri_lanka_mountain_bus_1785162610541.jpg',
    durationMinutes: 330,
    durationText: '5h 30m',
    offsetMinutesFromNow: 55,
    fareLKR: 1850,
    highway: false,
    busTypeTag: 'Scenic Hill Country Express',
    matchedBus: SAMPLE_BUS_ROUTES[4],
  },
  {
    id: 'route-slide-4',
    routeNumber: 'Route 15-1',
    routeName: 'A9 Northern Express Colombo ↔ Jaffna Sleeper',
    fromCity: 'Colombo Fort Stand 06',
    toCity: 'Jaffna Central Station',
    operator: 'Northern Highway Express Lines',
    operatorType: 'Private',
    busModel: 'Volvo B11R Multi-Axle Sleeper-Seater',
    imageUrl: '/images/sri_lanka_night_coach.jpg',
    durationMinutes: 465,
    durationText: '7h 45m',
    offsetMinutesFromNow: 75,
    fareLKR: 3200,
    highway: true,
    busTypeTag: 'Overnight Long-Distance Sleeper',
    matchedBus: SAMPLE_BUS_ROUTES[3],
  },
  {
    id: 'route-slide-5',
    routeNumber: 'Route 02',
    routeName: 'Colombo ↔ Galle & Matara SLTB Red Bus Trunk',
    fromCity: 'Colombo Fort Central',
    toCity: 'Matara Bus Stand',
    operator: 'Sri Lanka Transport Board (SLTB Southern)',
    operatorType: 'SLTB',
    busModel: 'Iconic Ashok Leyland Red Intercity Bus',
    imageUrl: '/images/sltb_red_bus.jpg',
    durationMinutes: 225,
    durationText: '3h 45m',
    offsetMinutesFromNow: 95,
    fareLKR: 520,
    highway: false,
    busTypeTag: 'SLTB National Red Bus',
    matchedBus: SAMPLE_BUS_ROUTES[1] || SAMPLE_BUS_ROUTES[0],
  },
  {
    id: 'route-slide-6',
    routeNumber: 'Route 49',
    routeName: 'Kandy ↔ Trincomalee Provincial AC Express',
    fromCity: 'Kandy Clock Tower Stand',
    toCity: 'Trincomalee Bus Stand',
    operator: 'Eastern Provincial Express',
    operatorType: 'Private',
    busModel: 'Isuzu Intercity Express Coach',
    imageUrl: '/images/sri_lanka_provincial_bus.jpg',
    durationMinutes: 255,
    durationText: '4h 15m',
    offsetMinutesFromNow: 115,
    fareLKR: 1250,
    highway: false,
    busTypeTag: 'Provincial Semi-Luxury Express',
    matchedBus: SAMPLE_BUS_ROUTES[5] || SAMPLE_BUS_ROUTES[0],
  },
];

interface RouteWiseBusesSliderProps {
  onSelectBook: (bus: BusRoute) => void;
  onSelectTrack: (bus: BusRoute) => void;
  onSelectTimetable?: (bus: BusRoute) => void;
}

export default function RouteWiseBusesSlider({ onSelectBook, onSelectTrack, onSelectTimetable }: RouteWiseBusesSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date('2026-07-28T10:00:00'));

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      setCurrentTime(new Date());
    }, 0);
    const interval = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BASE_ROUTE_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % BASE_ROUTE_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + BASE_ROUTE_SLIDES.length) % BASE_ROUTE_SLIDES.length);
  };

  // Helper to format Date to hh:mm A
  const formatTimeStr = (d: Date) => {
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  // Helper to compute slide details with current time + 2 hours window schedule
  const getDynamicSlideDetails = (slide: RouteSlideDefinition) => {
    const now = currentTime || new Date();
    const depTime = new Date(now.getTime() + slide.offsetMinutesFromNow * 60 * 1000);
    const arrTime = new Date(depTime.getTime() + slide.durationMinutes * 60 * 1000);

    const departureStr = formatTimeStr(depTime);
    const arrivalStr = formatTimeStr(arrTime);
    const minsLeft = slide.offsetMinutesFromNow;

    return {
      ...slide,
      departureTime: departureStr,
      arrivalTime: arrivalStr,
      minsLeftText: minsLeft < 60 ? `In ${minsLeft} mins` : `In 1h ${minsLeft - 60}m`,
    };
  };

  const currentSlideDefinition = BASE_ROUTE_SLIDES[currentIndex];
  const currentSlide = getDynamicSlideDetails(currentSlideDefinition);

  return (
    <section className="py-12 bg-slate-900 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[10px] font-black uppercase">
                Route-By-Route Showcase
              </span>
              <span className="text-xs text-slate-400 font-semibold">Verified NTC Buses & Operators</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Route-Wise Bus Schedule & Image Gallery Slider
            </h2>
          </div>

          {/* Quick Route Selector Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            {BASE_ROUTE_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  idx === currentIndex
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md font-extrabold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                }`}
              >
                {slide.routeNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Live Next 2 Hours Window Live Schedule Indicator Banner */}
        <div className="bg-slate-950/80 border border-sky-500/30 rounded-2xl p-3 px-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-extrabold text-white uppercase tracking-wider text-[11px]">
              Live 2-Hour Schedule Window
            </span>
            <span className="text-slate-400 font-medium">| Current Time:</span>
            <span className="font-mono font-bold text-sky-400" suppressHydrationWarning>
              {mounted ? formatTimeStr(currentTime) : formatTimeStr(currentTime)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-[11px]">Upcoming Bus Departure:</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-black border border-emerald-500/30" suppressHydrationWarning>
              {currentSlide.departureTime} ({currentSlide.minsLeftText})
            </span>
          </div>
        </div>

        {/* MAIN ROUTE SLIDER CONTAINER */}
        <div
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="relative bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-600/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Route Bus Photo Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl h-64 sm:h-80 md:h-96 group"
                >
                  <img
                    src={currentSlide.imageUrl}
                    alt={currentSlide.routeName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Top Floating Badge Row */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="text-sm font-black bg-gradient-to-r from-sky-500 to-indigo-600 text-slate-950 px-3 py-1 rounded-xl shadow-lg font-mono">
                      {currentSlide.routeNumber}
                    </span>

                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-xl border backdrop-blur-md ${
                        currentSlide.operatorType === 'SLTB'
                          ? 'bg-rose-950/80 text-rose-300 border-rose-700'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
                      }`}
                    >
                      {currentSlide.operatorType} Bus
                    </span>
                  </div>

                  {/* Bottom Vignette & Tag */}
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent">
                    <span className="text-xs font-extrabold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30">
                      {currentSlide.busTypeTag}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Side: Route Specifications & Direct Actions */}
            <div className="lg:col-span-6 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  {/* Origin to Destination Banner */}
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-sky-400 font-extrabold text-xs uppercase tracking-wider">
                      <Bus className="w-4 h-4" /> Route Specification
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                      {currentSlide.routeName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <span className="text-sky-300 font-bold">{currentSlide.fromCity}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-emerald-300 font-bold">{currentSlide.toCity}</span>
                    </div>
                  </div>

                  {/* Operator & Vehicle Specs */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Registered Operator</p>
                      <p className="font-bold text-white text-xs truncate mt-0.5">{currentSlide.operator}</p>
                    </div>

                    <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Bus Model / Coach</p>
                      <p className="font-bold text-slate-200 text-xs truncate mt-0.5">{currentSlide.busModel}</p>
                    </div>
                  </div>

                  {/* Time & Duration Grid with Current Departure & Arrival relative to current time */}
                  <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Departure</p>
                      <p className="text-sm font-black text-sky-300 mt-0.5" suppressHydrationWarning>{currentSlide.departureTime}</p>
                      <p className="text-[10px] font-bold text-emerald-400" suppressHydrationWarning>{currentSlide.minsLeftText}</p>
                    </div>

                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Arrival</p>
                      <p className="text-sm font-black text-indigo-300 mt-0.5" suppressHydrationWarning>{currentSlide.arrivalTime}</p>
                      <p className="text-[10px] text-slate-500 font-medium">Est. Arrival</p>
                    </div>

                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Duration</p>
                      <p className="text-sm font-black text-emerald-300 mt-0.5">{currentSlide.durationText}</p>
                      <p className="text-[10px] text-slate-500 font-medium">En Route</p>
                    </div>

                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Ticket Fare</p>
                      <p className="text-sm font-black text-amber-300 mt-0.5">LKR {currentSlide.fareLKR}</p>
                      <p className="text-[10px] text-slate-500 font-medium">Per Person</p>
                    </div>
                  </div>

                  {/* Interactive Action Buttons */}
                  <div className="pt-2 flex items-center justify-center gap-3">
                    {onSelectTimetable && (
                      <button
                        onClick={() => onSelectTimetable(currentSlide.matchedBus)}
                        className="flex-1 py-3 px-4 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-extrabold text-xs flex items-center justify-center gap-2 text-center"
                        id={`route-slide-timetable-btn-${currentSlide.routeNumber}`}
                      >
                        <Clock className="w-4 h-4 text-sky-400" /> View Times & Map
                      </button>
                    )}

                    <button
                      onClick={() => onSelectBook(currentSlide.matchedBus)}
                      className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/60 text-center"
                      id={`route-slide-book-btn-${currentSlide.routeNumber}`}
                    >
                      <Ticket className="w-4 h-4" /> Book Seat
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Navigation Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-sky-600 text-slate-300 hover:text-white border border-slate-700 transition-all"
                    id="route-slider-prev-btn"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-sky-600 text-slate-300 hover:text-white border border-slate-700 transition-all"
                    id="route-slider-next-btn"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {BASE_ROUTE_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentIndex ? 'w-6 bg-sky-400' : 'w-2 bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
