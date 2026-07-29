'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Wifi,
  Zap,
  ShieldCheck,
  Clock,
  Ticket,
  Sparkles,
  MapPin,
  Maximize2,
  Tv,
  Coffee,
  Wind,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BusRoute } from '@/lib/busData';

export interface LuxurySlide {
  id: string;
  title: string;
  categoryTag: string;
  routeNumber: string;
  routeTitle: string;
  description: string;
  imageUrl: string;
  bgStyle: 'highway-sunset' | 'cyber-dark' | 'emerald-hills' | 'royal-indigo';
  specs: {
    operator: string;
    seating: string;
    fareLKR: number;
    duration: string;
    amenities: string[];
  };
  matchedBusId: string;
}

const LUXURY_SLIDES: LuxurySlide[] = [
  {
    id: 'slide-1',
    title: 'Southern Expressway Volvo Super Luxury',
    categoryTag: 'E01 Expressway Express',
    routeNumber: 'EX 1-01',
    routeTitle: 'Colombo (Makumbura) ↔ Galle Fort',
    description:
      'Experience 100% air-conditioned high-speed travel on Sri Lanka’s Southern Expressway with plush 2x2 reclining leather seats and live GPS.',
    imageUrl: '/images/sri_lanka_luxury_bus.jpg',
    bgStyle: 'highway-sunset',
    specs: {
      operator: 'Southern Expressway Transport Co.',
      seating: '45 Reclining Seats',
      fareLKR: 1450,
      duration: '1h 15m',
      amenities: ['AC', 'Free Wi-Fi', 'USB Charging', 'Reclining Seats'],
    },
    matchedBusId: 'route-ex01-01',
  },
  {
    id: 'slide-2',
    title: 'Intercity SLTB Air-Conditioned Coach',
    categoryTag: 'Intercity AC SLTB',
    routeNumber: 'Route 01-AC',
    routeTitle: 'Colombo Fort (Bastian Mawatha) ↔ Kandy',
    description:
      'Punctual hourly intercity AC departures winding through Kadugannawa Pass incline with panoramic window vistas and digital seat reservation.',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1600',
    bgStyle: 'cyber-dark',
    specs: {
      operator: 'SLTB Central Expressway Division',
      seating: '42 Deluxe Seats',
      fareLKR: 980,
      duration: '3h 15m',
      amenities: ['AC', 'Music/TV', 'Reading Light', 'Luggage Bay'],
    },
    matchedBusId: 'route-01-01',
  },
  {
    id: 'slide-3',
    title: 'Hill Country Scenic Highway Cruiser',
    categoryTag: 'Super Luxury Hill Express',
    routeNumber: 'Route 79-A',
    routeTitle: 'Colombo ↔ Nuwara Eliya & Badulla',
    description:
      'Glide through mist-covered tea plantations in air-conditioned luxury coaches built specifically for smooth mountain curve navigation.',
    imageUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1600',
    bgStyle: 'emerald-hills',
    specs: {
      operator: 'Central Province Intercity Lines',
      seating: '38 Luxury Seats',
      fareLKR: 1850,
      duration: '5h 30m',
      amenities: ['AC', 'Reclining Seats', 'Extra Legroom', 'Live GPS'],
    },
    matchedBusId: 'route-79-01',
  },
  {
    id: 'slide-4',
    title: 'Northern Night Super Luxury Sleeper',
    categoryTag: 'A9 Northern Express',
    routeNumber: 'Route 15-Night',
    routeTitle: 'Colombo ↔ Jaffna Central Terminal',
    description:
      'Overnight express sleeper seating coach equipped with personal LED reading lamps, blanket service, and non-stop highway transit.',
    imageUrl: '/images/sri_lanka_night_coach.jpg',
    bgStyle: 'royal-indigo',
    specs: {
      operator: 'Jaffna Express Luxury Lines',
      seating: '36 Recliner Beds',
      fareLKR: 3200,
      duration: '7h 45m',
      amenities: ['AC', 'Bed Recline', 'Free Water', 'Charging Ports'],
    },
    matchedBusId: 'route-15-01',
  },
];

interface LuxuryBusesSliderProps {
  onSelectBookBus?: (busId: string) => void;
}

export default function LuxuryBusesSlider({ onSelectBookBus }: LuxuryBusesSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeBgTheme, setActiveBgTheme] = useState<'gradient' | 'cyber' | 'emerald' | 'blur'>('gradient');

  const currentSlide = LUXURY_SLIDES[currentIndex];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % LUXURY_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % LUXURY_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + LUXURY_SLIDES.length) % LUXURY_SLIDES.length);
  };

  // Background style helper mapping
  const getContainerBackgroundClass = () => {
    switch (activeBgTheme) {
      case 'cyber':
        return 'bg-gradient-to-br from-slate-950 via-sky-950/80 to-slate-950 border-sky-500/30';
      case 'emerald':
        return 'bg-gradient-to-br from-slate-950 via-emerald-950/80 to-slate-950 border-emerald-500/30';
      case 'blur':
        return 'bg-slate-950/90 backdrop-blur-xl border-slate-700/80';
      default:
        return 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 border-slate-800';
    }
  };

  return (
    <section className="relative py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-black uppercase">
              Showcase Fleet
            </span>
            <span className="text-xs text-slate-400 font-semibold">Sri Lanka Super Luxury Express Coaches</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Flagship Luxury Buses & Expressways
          </h2>
        </div>

        {/* Background Mode Selector Toggle */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1.5 rounded-2xl shrink-0 self-start sm:self-auto">
          <span className="text-[10px] font-bold text-slate-400 px-2 flex items-center gap-1">
            <Layers className="w-3 h-3 text-sky-400" /> Bg Theme:
          </span>
          <button
            onClick={() => setActiveBgTheme('gradient')}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              activeBgTheme === 'gradient'
                ? 'bg-sky-600 text-white shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Sunset
          </button>
          <button
            onClick={() => setActiveBgTheme('cyber')}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              activeBgTheme === 'cyber'
                ? 'bg-sky-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Cyber Sky
          </button>
          <button
            onClick={() => setActiveBgTheme('emerald')}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all ${
              activeBgTheme === 'emerald'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Emerald
          </button>
        </div>
      </div>

      {/* MAIN SLIDER CONTAINER WITH DYNAMIC BACKGROUND */}
      <div
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className={`relative rounded-3xl border shadow-2xl overflow-hidden transition-all duration-700 p-6 sm:p-8 ${getContainerBackgroundClass()}`}
      >
        {/* Dynamic Full-Bleed Blurred Background Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSlide.id}
              src={currentSlide.imageUrl}
              alt=""
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.22, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover object-center filter blur-xl saturate-150 transform scale-105"
            />
          </AnimatePresence>
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />

          {/* Ambient Glowing Orbs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/20 rounded-full filter blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/20 rounded-full filter blur-3xl pointer-events-none" />
        </div>

        {/* SLIDE CONTENT GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Slide Details */}
          <div className="lg:col-span-6 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" /> {currentSlide.categoryTag}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-amber-300 font-mono text-xs font-bold">
                    {currentSlide.routeNumber}
                  </span>
                </div>

                {/* Title & Route */}
                <div>
                  <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                    {currentSlide.title}
                  </h3>
                  <p className="text-sky-300 font-bold text-sm sm:text-base flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    {currentSlide.routeTitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                  {currentSlide.description}
                </p>

                {/* Specs Pill Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Operator</p>
                    <p className="text-xs font-bold text-slate-200 truncate">{currentSlide.specs.operator}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Est. Duration</p>
                    <p className="text-xs font-black text-emerald-400">{currentSlide.specs.duration}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Fare Starting</p>
                    <p className="text-xs font-black text-amber-300">LKR {currentSlide.specs.fareLKR}</p>
                  </div>
                </div>

                {/* Amenities list */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {currentSlide.specs.amenities.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 border border-slate-700 text-[11px] font-medium flex items-center gap-1"
                    >
                      {item === 'AC' && <Wind className="w-3 h-3 text-sky-400" />}
                      {item.includes('Wi-Fi') && <Wifi className="w-3 h-3 text-emerald-400" />}
                      {item}
                    </span>
                  ))}
                </div>

                {/* Book Action Button */}
                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => onSelectBookBus?.(currentSlide.matchedBusId)}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-sky-950/50 flex items-center gap-2 transition-transform active:scale-95"
                    id={`slider-book-btn-${currentSlide.id}`}
                  >
                    <Ticket className="w-4 h-4 text-slate-950 stroke-[3]" /> Book Seats on This Coach
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Image Card Frame */}
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl group h-64 sm:h-80 md:h-96"
              >
                <img
                  src={currentSlide.imageUrl}
                  alt={currentSlide.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                {/* Subtle Image Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                {/* Slide Number Tag */}
                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700 text-xs font-mono font-bold text-sky-300">
                  0{currentIndex + 1} / 0{LUXURY_SLIDES.length}
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200 bg-slate-900/80 backdrop-blur-md p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold">NTC Verified Fleet</span>
                  </div>
                  <span className="text-amber-300 font-bold">{currentSlide.specs.seating}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Controls */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-slate-900/90 hover:bg-sky-600 text-slate-300 hover:text-white border border-slate-700 transition-all shadow-md active:scale-90"
                  id="slider-prev-btn"
                  title="Previous Luxury Bus"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-slate-900/90 hover:bg-sky-600 text-slate-300 hover:text-white border border-slate-700 transition-all shadow-md active:scale-90"
                  id="slider-next-btn"
                  title="Next Luxury Bus"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Dot Indicators */}
              <div className="flex items-center gap-2">
                {LUXURY_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIndex ? 'w-8 bg-sky-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                    title={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
