'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface SriLankanBusTypeInfo {
  id: string;
  typeName: string;
  sriLankanName: string;
  categoryTag: string;
  badgeColor: string;
  accentColor: string;
  imageUrl: string;
  description: string;
  keyFeatures: string[];
  fareRangeLKR: string;
  operatorTypes: 'SLTB' | 'Private' | 'Both';
  seatingCapacity: string;
}

/* Custom Intuitive SVG Icon Components for each Bus Category */

function SuperLuxurySvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Express coach aerodynamic body */}
      <rect x="8" y="18" width="48" height="28" rx="6" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* Curved windshield */}
      <path d="M40 22H52C54 22 55.5 23.5 55 25.5L53.5 32H40V22Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2" />
      {/* Side windows */}
      <rect x="12" y="22" width="7" height="10" rx="1.5" fill="currentColor" fillOpacity="0.4" />
      <rect x="21" y="22" width="7" height="10" rx="1.5" fill="currentColor" fillOpacity="0.4" />
      <rect x="30" y="22" width="7" height="10" rx="1.5" fill="currentColor" fillOpacity="0.4" />
      {/* Double expressway wheels */}
      <circle cx="18" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="38" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="48" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      {/* Speed wings / highway trails */}
      <path d="M4 26H1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M6 32H2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M5 38H3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* Crown / Highway Lightning Badge */}
      <path d="M30 8L33 13L38 10L35 17H25L22 10L27 13L30 8Z" fill="currentColor" />
    </svg>
  );
}

function IntercityAcSvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Intercity coach body */}
      <rect x="6" y="20" width="50" height="26" rx="5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* Large observation windows */}
      <rect x="11" y="24" width="11" height="10" rx="2" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
      <rect x="24" y="24" width="11" height="10" rx="2" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
      <rect x="37" y="24" width="12" height="10" rx="2" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
      {/* Wheels */}
      <circle cx="16" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="46" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      {/* Snowflake AC emblem top right */}
      <path d="M50 6V16M45 11H55M46.5 7.5L53.5 14.5M53.5 7.5L46.5 14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Airflow waves */}
      <path d="M12 38C16 38 18 36 22 36C26 36 28 38 32 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

function SltbSemiLuxurySvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bus body */}
      <rect x="8" y="18" width="48" height="28" rx="4" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* High-back seat indicators */}
      <path d="M14 24V32M22 24V32M30 24V32M38 24V32M46 24V32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* SLTB Deluxe star emblem top center */}
      <path d="M32 6L34.5 12H41L35.8 15.8L37.8 22L32 18.2L26.2 22L28.2 15.8L23 12H29.5L32 6Z" fill="currentColor" />
      {/* Wheels */}
      <circle cx="18" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="46" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      {/* Front bumper */}
      <rect x="52" y="38" width="5" height="4" rx="1" fill="currentColor" />
    </svg>
  );
}

function SemiLuxurySvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Private express bus profile */}
      <rect x="6" y="20" width="50" height="26" rx="5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* Slanted windows for high-speed style */}
      <path d="M12 24L15 32H21L18 24H12Z" fill="currentColor" fillOpacity="0.4" />
      <path d="M22 24L25 32H31L28 24H22Z" fill="currentColor" fillOpacity="0.4" />
      <path d="M32 24L35 32H41L38 24H32Z" fill="currentColor" fillOpacity="0.4" />
      <path d="M42 24L45 32H50V24H42Z" fill="currentColor" fillOpacity="0.4" />
      {/* Musical notes & entertainment sound waves */}
      <path d="M52 8V16M52 10L58 7V13L52 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="50" cy="16" r="2.5" fill="currentColor" />
      <circle cx="56" cy="13" r="2.5" fill="currentColor" />
      {/* Wheels */}
      <circle cx="16" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="44" cy="46" r="4.5" fill="currentColor" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function SltbNormalSvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Iconic Front View of Sri Lanka Red Bus */}
      <rect x="14" y="10" width="36" height="42" rx="6" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* Route destination box at top */}
      <rect x="20" y="14" width="24" height="6" rx="1.5" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.5" />
      {/* Split front windshield */}
      <rect x="18" y="23" width="13" height="11" rx="2" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="33" y="23" width="13" height="11" rx="2" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
      {/* Classic Sri Lanka Bus Radiator Grille */}
      <path d="M22 38H42M22 41H42M22 44H42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {/* Dual iconic round headlights */}
      <circle cx="18" cy="41" r="2.5" fill="currentColor" stroke="currentColor" strokeWidth="1" />
      <circle cx="46" cy="46" r="2.5" fill="currentColor" stroke="currentColor" strokeWidth="1" />
      {/* Front bumper */}
      <rect x="12" y="48" width="40" height="4" rx="2" fill="currentColor" />
    </svg>
  );
}

function NightSleeperSvgIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Night bus body */}
      <rect x="6" y="22" width="50" height="25" rx="5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="3" />
      {/* Reclining sleeper berth silhouette */}
      <path d="M12 35L20 30H30L34 35H12Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M34 35L42 30H48V35H34Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
      {/* Crescent Moon & Stars top right */}
      <path d="M50 6C47 6 44.5 8 44 11C45.5 11 47 10.5 48 9.5C49 11 51 12 53 11.5C51.5 13.5 50.5 16 52 18C48 18 45 15 45 11.5C45.5 8.5 47.5 6.5 50 6Z" fill="currentColor" />
      <circle cx="38" cy="8" r="1" fill="currentColor" />
      <circle cx="42" cy="14" r="1.5" fill="currentColor" />
      <circle cx="57" cy="10" r="1" fill="currentColor" />
      {/* Multi-axle wheels for sleeper coach */}
      <circle cx="15" cy="47" r="4" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="38" cy="47" r="4" fill="currentColor" stroke="currentColor" strokeWidth="2" />
      <circle cx="47" cy="47" r="4" fill="currentColor" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function getBusTypeSvgIcon(id: string, className = 'w-6 h-6') {
  switch (id) {
    case 'super-luxury':
    case 'sltb-luxury':
      return <SuperLuxurySvgIcon className={className} />;
    case 'intercity-ac':
    case 'intercity-services':
      return <IntercityAcSvgIcon className={className} />;
    case 'sltb-semi-luxury':
      return <SltbSemiLuxurySvgIcon className={className} />;
    case 'semi-luxury':
      return <SemiLuxurySvgIcon className={className} />;
    case 'sltb-normal':
    case 'normal':
      return <SltbNormalSvgIcon className={className} />;
    default:
      return <SuperLuxurySvgIcon className={className} />;
  }
}

export const SRI_LANKAN_BUS_TYPES: SriLankanBusTypeInfo[] = [
  {
    id: 'super-luxury',
    typeName: 'Super Luxury',
    sriLankanName: 'අධි සුඛෝපභෝගී සේවාව (Expressway & High Speed Super Luxury)',
    categoryTag: 'Expressway & Highways',
    badgeColor: 'bg-sky-500 text-slate-950',
    accentColor: 'text-sky-400 border-sky-500/40 bg-sky-500/10',
    imageUrl: '/images/sri_lanka_luxury_bus.jpg',
    description:
      'Premier air-conditioned Volvo & Yutong luxury coaches operating on Sri Lanka’s expressways (E01, E03, E04). Offers 100% non-stop highway travel with 2x2 reclining leather seats, individual USB ports, and real-time GPS tracking.',
    keyFeatures: ['Full Air-Conditioning', 'Non-Stop Highway Express', '2x2 Plush Reclining Seats', 'USB Mobile Charging', 'Spacious Luggage Compartments'],
    fareRangeLKR: 'LKR 1,200 - LKR 2,200',
    operatorTypes: 'Both',
    seatingCapacity: '40 - 45 Reclining Seats',
  },
  {
    id: 'intercity-ac',
    typeName: 'Intercity AC',
    sriLankanName: 'අන්තර්නගර ශීතල කළ බස් සේවාව (Intercity Express AC)',
    categoryTag: 'Commercial Trunk Routes',
    badgeColor: 'bg-emerald-500 text-slate-950',
    accentColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    imageUrl: '/images/sri_lanka_night_coach.jpg',
    description:
      'Scheduled express air-conditioned coaches operating along primary trunk corridors (e.g. Colombo–Kandy, Colombo–Galle, Colombo–Puttalam). Features reserved seating, onboard audio/video entertainment, and limited stage stops.',
    keyFeatures: ['Continuous Air Conditioning', 'Numbered Reserved Seats', 'Limited Express Stops', 'Onboard TV & Music System', 'High Frequency Departures'],
    fareRangeLKR: 'LKR 850 - LKR 1,800',
    operatorTypes: 'Both',
    seatingCapacity: '42 - 45 Reserved Seats',
  },
  {
    id: 'sltb-luxury',
    typeName: 'SLTB Luxury',
    sriLankanName: 'ලං.ග.ම. සුඛෝපභෝගී සේවාව (SLTB Luxury Express)',
    categoryTag: 'SLTB National Carrier',
    badgeColor: 'bg-blue-600 text-white',
    accentColor: 'text-blue-400 border-blue-500/40 bg-blue-500/10',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1600',
    description:
      'Government Sri Lanka Transport Board air-conditioned luxury buses operating long-distance inter-provincial routes with regulated government fares and high reliability.',
    keyFeatures: ['Air Conditioning', 'High-Back Reclining Seats', 'Regulated SLTB Fares', 'Inter-Provincial Direct Service', 'Scheduled Timetable'],
    fareRangeLKR: 'LKR 950 - LKR 1,900',
    operatorTypes: 'SLTB',
    seatingCapacity: '45 Reclining Seats',
  },
  {
    id: 'sltb-normal',
    typeName: 'SLTB Normal',
    sriLankanName: 'ලං.ග.ම. සාමාන්‍ය සේවාව (Standard National Red Bus)',
    categoryTag: 'Standard Red Bus',
    badgeColor: 'bg-red-700 text-white',
    accentColor: 'text-red-400 border-red-500/40 bg-red-500/10',
    imageUrl: '/images/sltb_red_bus.jpg',
    description:
      'The iconic red SLTB Ashok Leyland buses providing affordable public transportation across every village, town, and hill pass in Sri Lanka with universal access and fixed NTC fares.',
    keyFeatures: ['Most Economical Fare Class', 'Maximum Islandwide Reach', 'High Capacity Standing & Seating', 'Frequent All-Day Operations', 'NTC Standard Tariff'],
    fareRangeLKR: 'LKR 120 - LKR 650',
    operatorTypes: 'SLTB',
    seatingCapacity: '54 - 60 Capacity',
  },
  {
    id: 'sltb-semi-luxury',
    typeName: 'SLTB Semi Luxury',
    sriLankanName: 'ලං.ග.ම. අර්ධ සුඛෝපභෝගී සේවාව (SLTB Semi Luxury Express)',
    categoryTag: 'National Carrier Deluxe',
    badgeColor: 'bg-rose-500 text-white',
    accentColor: 'text-rose-400 border-rose-500/40 bg-rose-500/10',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1600',
    description:
      'State-managed Sri Lanka Transport Board (SLTB) deluxe inter-provincial buses. Designed for comfortable long-distance road travel with cushioned high-back seats.',
    keyFeatures: ['Cushioned High-Back Seats', 'Government Regulated Fares', 'Semi-Express Rapid Transit', 'Direct Inter-Provincial Routes', 'Reliable Scheduled Timetable'],
    fareRangeLKR: 'LKR 450 - LKR 1,100',
    operatorTypes: 'SLTB',
    seatingCapacity: '48 Cushioned Seats',
  },
  {
    id: 'normal',
    typeName: 'Normal',
    sriLankanName: 'සාමාන්‍ය පෞද්ගලික සේවාව (Standard Private Bus)',
    categoryTag: 'Standard Private',
    badgeColor: 'bg-slate-600 text-white',
    accentColor: 'text-slate-400 border-slate-500/40 bg-slate-500/10',
    imageUrl: '/images/sri_lanka_provincial_bus.jpg',
    description:
      'Standard private islandwide buses connecting suburban and rural routes with high frequency, all-stage stopping patterns, and standard government fares.',
    keyFeatures: ['Standard All-Stage Stops', 'Economical Fares', 'Frequent Departures', 'Wide Local Access', 'NTC Fare Regulated'],
    fareRangeLKR: 'LKR 120 - LKR 600',
    operatorTypes: 'Private',
    seatingCapacity: '50 Seats',
  },
  {
    id: 'semi-luxury',
    typeName: 'Semi Luxury',
    sriLankanName: 'අර්ධ සුඛෝපභෝගී පෞද්ගලික සේවාව (Private Semi Luxury Express)',
    categoryTag: 'Inter-Provincial Private',
    badgeColor: 'bg-amber-500 text-slate-950',
    accentColor: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
    imageUrl: 'https://images.unsplash.com/photo-1509749837427-ac94a2553d0e?q=80&w=1600',
    description:
      'Vibrant private intercity coaches featuring distinctive colorful artwork, musical systems, and semi-express stopping schedules connecting major provincial towns across the island.',
    keyFeatures: ['Vibrant Exterior Art & Livery', 'Sound System & Video Screens', 'Semi-Express Stopping Pattern', 'High Frequency Operations', 'Curtains & Wide Windows'],
    fareRangeLKR: 'LKR 350 - LKR 980',
    operatorTypes: 'Private',
    seatingCapacity: '50 - 54 Seats',
  },
];

interface SriLankanBusTypesProps {
  onSelectTypeFilter?: (category: string) => void;
}

export default function SriLankanBusTypes({ onSelectTypeFilter }: SriLankanBusTypesProps) {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('super-luxury');

  const selectedIndex = SRI_LANKAN_BUS_TYPES.findIndex((t) => t.id === selectedTypeId);
  const safeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const selectedType = SRI_LANKAN_BUS_TYPES[safeIndex];

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const prevIdx = (safeIndex - 1 + SRI_LANKAN_BUS_TYPES.length) % SRI_LANKAN_BUS_TYPES.length;
    const newType = SRI_LANKAN_BUS_TYPES[prevIdx];
    setSelectedTypeId(newType.id);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const nextIdx = (safeIndex + 1) % SRI_LANKAN_BUS_TYPES.length;
    const newType = SRI_LANKAN_BUS_TYPES[nextIdx];
    setSelectedTypeId(newType.id);
  };

  return (
    <section className="py-12 bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
            Official NTC Service Classes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sri Lankan Bus Types & Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Explore Sri Lanka’s 7 bus service classifications with custom iconography, ranging from Expressway Super Luxury coaches to iconic SLTB Normal red buses.
          </p>
        </div>

        {/* Bus Category Grid Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {SRI_LANKAN_BUS_TYPES.map((type, idx) => {
            const isSelected = selectedTypeId === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedTypeId(type.id);
                }}
                className={`p-3.5 rounded-2xl text-center transition-all relative flex flex-col items-center justify-center border group cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-sky-500 ring-2 ring-sky-500/40 shadow-xl shadow-sky-950/50'
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
                }`}
                id={`bus-type-card-${type.id}`}
              >
                {/* Custom SVG Icon Container */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2.5 transition-transform group-hover:scale-105 border ${
                    isSelected
                      ? type.accentColor
                      : 'bg-slate-800/80 text-slate-300 border-slate-700/60 group-hover:text-white'
                  }`}
                >
                  {getBusTypeSvgIcon(type.id, 'w-6 h-6')}
                </div>

                <h3 className={`text-xs font-black leading-tight text-center ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {type.typeName}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Detailed Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl relative overflow-hidden"
          >
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/10 rounded-full filter blur-3xl pointer-events-none" />

            {/* Left Column: Image Preview with High-Contrast Floating Slider Controls */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl group h-64 sm:h-80">
                <img
                  src={selectedType.imageUrl}
                  alt={selectedType.typeName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85" />

                {/* Custom SVG Icon & Badge Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                  <div className="p-2 rounded-xl bg-slate-950/90 backdrop-blur border border-slate-700/80 text-sky-400">
                    {getBusTypeSvgIcon(selectedType.id, 'w-5 h-5')}
                  </div>
                  <span className={`text-xs font-black px-3 py-1 rounded-full uppercase shadow-lg ${selectedType.badgeColor}`}>
                    {selectedType.categoryTag}
                  </span>
                </div>

                {/* Floating Prev Arrow Button - Explicit dark slate bg + white icon to guarantee 100% visibility */}
                <button
                  type="button"
                  onClick={handlePrev}
                  style={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#ffffff' }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full hover:bg-sky-600 border transition-all shadow-2xl flex items-center justify-center z-20 cursor-pointer active:scale-95 group/arrow"
                  title="Previous Bus Type"
                  aria-label="Previous Bus Type"
                >
                  <ChevronLeft className="w-6 h-6 shrink-0 group-hover/arrow:scale-110 transition-transform" style={{ color: '#ffffff' }} />
                </button>

                {/* Floating Next Arrow Button - Explicit dark slate bg + white icon to guarantee 100% visibility */}
                <button
                  type="button"
                  onClick={handleNext}
                  style={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#ffffff' }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full hover:bg-sky-600 border transition-all shadow-2xl flex items-center justify-center z-20 cursor-pointer active:scale-95 group/arrow"
                  title="Next Bus Type"
                  aria-label="Next Bus Type"
                >
                  <ChevronRight className="w-6 h-6 shrink-0 group-hover/arrow:scale-110 transition-transform" style={{ color: '#ffffff' }} />
                </button>

                {/* Slider Pagination Dots */}
                <div
                  style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)' }}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-700 backdrop-blur z-20 shadow-lg"
                >
                  {SRI_LANKAN_BUS_TYPES.map((type, idx) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedTypeId(type.id);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex ? 'w-6 bg-sky-400' : 'w-2 bg-slate-500 hover:bg-slate-300'
                      }`}
                      title={type.typeName}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Descriptions & Attributes with High-Contrast Typography */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-1.5 rounded-lg bg-slate-800 text-sky-400 border border-slate-700/60">
                    {getBusTypeSvgIcon(selectedType.id, 'w-4 h-4')}
                  </div>
                  <span className="text-[11px] font-mono font-extrabold text-sky-400 uppercase tracking-wider">
                    {selectedType.sriLankanName}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {selectedType.typeName}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                {selectedType.description}
              </p>

              {/* Key Features List */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                  Service Amenities & Features:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedType.keyFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-100 font-medium shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seating Layout Info & Slider Controls */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Seating Layout:</span>
                  <span className="text-xs font-extrabold text-sky-300 bg-sky-500/20 px-3 py-1 rounded-xl border border-sky-500/40">
                    {selectedType.seatingCapacity}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-slate-300">
                    {safeIndex + 1} of {SRI_LANKAN_BUS_TYPES.length}
                  </span>

                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-all flex items-center gap-1 text-xs font-bold shadow-md cursor-pointer active:scale-95"
                    id="bus-type-prev-btn"
                  >
                    <ChevronLeft className="w-4 h-4 text-slate-200" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold transition-all flex items-center gap-1.5 text-xs shadow-lg shadow-sky-600/30 cursor-pointer active:scale-95"
                    id="bus-type-next-btn"
                  >
                    <span>Next Bus Type</span>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Optional CTA to filter main routes */}
              {onSelectTypeFilter && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectTypeFilter(selectedType.typeName)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-sky-600/20 border border-slate-700 hover:border-sky-500/50 text-sky-300 hover:text-white font-extrabold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Explore All {selectedType.typeName} Schedules & Fares</span>
                    <ArrowRight className="w-4 h-4 text-sky-400" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}


