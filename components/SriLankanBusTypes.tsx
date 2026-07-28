'use client';

import React, { useState } from 'react';
import {
  Bus,
  Zap,
  Wind,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface SriLankanBusTypeInfo {
  id: string;
  typeName: string;
  sriLankanName: string;
  categoryTag: string;
  badgeColor: string;
  imageUrl: string;
  description: string;
  keyFeatures: string[];
  fareRangeLKR: string;
  operatorTypes: 'SLTB' | 'Private' | 'Both';
  seatingCapacity: string;
}

export const SRI_LANKAN_BUS_TYPES: SriLankanBusTypeInfo[] = [
  {
    id: 'super-luxury',
    typeName: 'Super Luxury Services',
    sriLankanName: 'අධි සුඛෝපභෝගී සේවාව (Expressway & High Speed Super Luxury)',
    categoryTag: 'Expressway & Major Highways',
    badgeColor: 'bg-sky-500 text-slate-950',
    imageUrl: '/images/sri_lanka_luxury_bus.jpg',
    description:
      'Premier air-conditioned Volvo & Yutong luxury coaches operating on Sri Lanka’s expressways (E01, E03, E04). Offers 100% non-stop highway travel with 2x2 reclining leather seats, individual USB ports, and real-time GPS tracking.',
    keyFeatures: ['Full Air-Conditioning', 'Non-Stop Highway Express', '2x2 Plush Reclining Seats', 'USB Mobile Charging', 'Spacious Luggage Compartments'],
    fareRangeLKR: 'LKR 1,200 - LKR 2,200',
    operatorTypes: 'Both',
    seatingCapacity: '40 - 45 Reclining Seats',
  },
  {
    id: 'intercity-services',
    typeName: 'Intercity AC Services',
    sriLankanName: 'අන්තර්නගර ශීතල කළ බස් සේවාව (Intercity Express AC)',
    categoryTag: 'Major Commercial Trunk Routes',
    badgeColor: 'bg-emerald-500 text-slate-950',
    imageUrl: '/images/sri_lanka_express_bus_1785162593922.jpg',
    description:
      'Scheduled express air-conditioned coaches operating along primary trunk corridors (e.g. Colombo–Kandy, Colombo–Galle, Colombo–Puttalam). Features reserved seating, onboard audio/video entertainment, and limited stage stops.',
    keyFeatures: ['Continuous Air Conditioning', 'Numbered Reserved Seats', 'Limited Express Stops', 'Onboard TV & Music System', 'High Frequency Departures'],
    fareRangeLKR: 'LKR 850 - LKR 1,800',
    operatorTypes: 'Both',
    seatingCapacity: '42 - 45 Reserved Seats',
  },
  {
    id: 'sltb-semi-luxury',
    typeName: 'SLTB Semi Luxury',
    sriLankanName: 'ලං.ග.ම. අර්ධ සුඛෝපභෝගී සේවාව (SLTB Semi Luxury Express)',
    categoryTag: 'National Carrier Deluxe',
    badgeColor: 'bg-rose-500 text-white',
    imageUrl: '/images/sltb_red_bus.jpg',
    description:
      'State-managed Sri Lanka Transport Board (SLTB) deluxe inter-provincial buses. Designed for comfortable long-distance road travel with cushioned seats, high reliability, and regulated government tariff structures.',
    keyFeatures: ['Cushioned High-Back Seats', 'Government Regulated Fares', 'Semi-Express Rapid Transit', 'Direct Inter-Provincial Routes', 'Reliable Scheduled Timetable'],
    fareRangeLKR: 'LKR 450 - LKR 1,100',
    operatorTypes: 'SLTB',
    seatingCapacity: '48 Cushioned Seats',
  },
  {
    id: 'semi-luxury',
    typeName: 'Semi Luxury Services',
    sriLankanName: 'අර්ධ සුඛෝපභෝගී පෞද්ගලික සේවාව (Private Semi Luxury Express)',
    categoryTag: 'Inter-Provincial Private Express',
    badgeColor: 'bg-amber-500 text-slate-950',
    imageUrl: '/images/sri_lanka_provincial_bus.jpg',
    description:
      'Vibrant private intercity coaches featuring distinctive colorful artwork, musical systems, and semi-express stopping schedules connecting major provincial towns across the island.',
    keyFeatures: ['Vibrant Exterior Art & Livery', 'Sound System & Video Screens', 'Semi-Express Stopping Pattern', 'High Frequency Operations', 'Curtains & Wide Windows'],
    fareRangeLKR: 'LKR 350 - LKR 980',
    operatorTypes: 'Private',
    seatingCapacity: '50 - 54 Seats',
  },
  {
    id: 'sltb-normal',
    typeName: 'SLTB Normal Service',
    sriLankanName: 'ලං.ග.ම. සාමාන්‍ය සේවාව (Standard National Red Bus)',
    categoryTag: 'Standard Public Transport',
    badgeColor: 'bg-red-700 text-white',
    imageUrl: '/images/sltb_red_bus.jpg',
    description:
      'The iconic red SLTB Ashok Leyland buses providing affordable public transportation across every village, town, and hill pass in Sri Lanka with universal access and fixed NTC fares.',
    keyFeatures: ['Most Economical Fare Class', 'Maximum Islandwide Reach', 'High Capacity Standing & Seating', 'Frequent All-Day Operations', 'NTC Standard Tariff'],
    fareRangeLKR: 'LKR 120 - LKR 650',
    operatorTypes: 'SLTB',
    seatingCapacity: '54 - 60 Capacity',
  },
  {
    id: 'night-sleeper',
    typeName: 'Night Sleeper Services',
    sriLankanName: 'රාත්‍රී සුඛෝපභෝගී සේවාව (Long Distance Night Sleeper)',
    categoryTag: 'A9 & Eastern Overnight Express',
    badgeColor: 'bg-indigo-500 text-white',
    imageUrl: '/images/sri_lanka_night_coach.jpg',
    description:
      'Multi-axle luxury overnight coaches traveling to Northern (Jaffna) and Eastern (Batticaloa, Trincomalee) provinces via the A9 highway. Features deep push-back reclining seats, blanket service, and non-stop night travel.',
    keyFeatures: ['Deep Push-Back Recliners', 'Complimentary Water & Blanket', 'Non-Stop Overnight Highway Run', 'Individual Reading Lights', 'Smooth Air-Suspension Ride'],
    fareRangeLKR: 'LKR 2,500 - LKR 3,800',
    operatorTypes: 'Private',
    seatingCapacity: '36 - 40 Sleeper Seats',
  },
];

interface SriLankanBusTypesProps {
  onSelectTypeFilter?: (category: string) => void;
}

export default function SriLankanBusTypes({ onSelectTypeFilter }: SriLankanBusTypesProps) {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('super-luxury');

  const selectedType = SRI_LANKAN_BUS_TYPES.find((t) => t.id === selectedTypeId) || SRI_LANKAN_BUS_TYPES[0];

  return (
    <section className="py-12 bg-slate-950 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
            Official NTC Service Classes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sri Lankan Bus Types & Services
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Explore Sri Lanka’s bus service classifications ranging from Super Luxury Expressway coaches to iconic SLTB Normal red buses.
          </p>
        </div>

        {/* Bus Type Filter Tabs Slider Bar */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {SRI_LANKAN_BUS_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedTypeId(type.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all shrink-0 border flex items-center gap-2 ${
                selectedTypeId === type.id
                  ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-lg shadow-sky-950/50'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Bus className="w-4 h-4 shrink-0" />
              <span>{type.typeName}</span>
            </button>
          ))}
        </div>

        {/* Detailed Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl relative overflow-hidden"
          >
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/10 rounded-full filter blur-3xl pointer-events-none" />

            {/* Left Column: Image Preview */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl group h-64 sm:h-80">
                <img
                  src={selectedType.imageUrl}
                  alt={selectedType.typeName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-black px-3 py-1 rounded-full uppercase ${selectedType.badgeColor}`}>
                    {selectedType.categoryTag}
                  </span>
                </div>

                {/* Operator Type */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">Authority / Operator:</span>
                  <span className="font-extrabold text-amber-300">{selectedType.operatorTypes} Fleet</span>
                </div>
              </div>
            </div>

            {/* Right Column: Descriptions & Attributes */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                  {selectedType.sriLankanName}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedType.typeName}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedType.description}
              </p>

              {/* Key Features List */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Service Amenities & Features:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedType.keyFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seating Layout Info */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Seating Layout:</span>
                  <span className="text-xs font-extrabold text-sky-300 bg-sky-950/60 px-2.5 py-1 rounded-lg border border-sky-800/50">{selectedType.seatingCapacity}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

