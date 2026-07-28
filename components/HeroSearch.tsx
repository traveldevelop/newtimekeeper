'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  Search,
  ArrowRightLeft,
  Sparkles,
  Zap,
  Shield,
  Clock,
  Compass,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SRI_LANKA_CITIES, BUS_CATEGORIES } from '@/lib/busData';
import { useLanguage } from '@/lib/LanguageContext';

interface HeroSearchProps {
  onSearchSubmit: (from: string, to: string, date: string, category: string, highwayOnly: boolean) => void;
  onQuickRouteSelect: (from: string, to: string) => void;
}

export default function HeroSearch({ onSearchSubmit, onQuickRouteSelect }: HeroSearchProps) {
  const { t } = useLanguage();
  const [fromCity, setFromCity] = useState('Colombo');
  const [toCity, setToCity] = useState('Galle');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [category, setCategory] = useState('all');
  const [highwayOnly, setHighwayOnly] = useState(false);

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(fromCity, toCity, date, category, highwayOnly);
  };

  return (
    <div className="relative bg-slate-900 text-white pt-8 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Hero Banner Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-25">
        <img
          src="/images/sri_lanka_express_bus_1785162593922.jpg"
          alt="Sri Lanka Highway Express Bus"
          className="w-full h-full object-cover object-center filter saturate-120"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/60" />
      </div>

      {/* Decorative Glow Circles */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center mb-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-sky-500/30 text-sky-300 text-xs font-semibold shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>National Transit Commission (NTC) Express & SLTB Network</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="hidden sm:inline-block text-emerald-300 font-bold">2026 Timetables Updated</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {t('heroTitle')}
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-medium max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>
        </motion.div>

        {/* Main Search Card Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="bg-slate-800/90 border border-slate-700 shadow-2xl rounded-3xl p-5 sm:p-6 backdrop-blur-md relative"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Top Grid: From, Swap, To, Date */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              {/* From City */}
              <div className="md:col-span-4 space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" /> {t('fromPlaceholder')}
                </label>
                <div className="relative">
                  <select
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent appearance-none cursor-pointer"
                    id="search-from-city-select"
                  >
                    {SRI_LANKA_CITIES.map((city) => (
                      <option key={city} value={city} disabled={city === toCity}>
                        {city} {city === 'Colombo' ? '(Fort / Makumbura Hub)' : ''}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center py-1 md:py-0">
                <button
                  type="button"
                  onClick={handleSwapCities}
                  className="p-3 rounded-full bg-slate-700/80 hover:bg-sky-600 text-slate-200 hover:text-white transition-all shadow-md active:scale-90 border border-slate-600"
                  title="Swap Origin and Destination"
                  id="swap-cities-btn"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              {/* To City */}
              <div className="md:col-span-4 space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {t('toPlaceholder')}
                </label>
                <div className="relative">
                  <select
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
                    id="search-to-city-select"
                  >
                    {SRI_LANKA_CITIES.map((city) => (
                      <option key={city} value={city} disabled={city === fromCity}>
                        {city} {city === 'Galle' ? '(Fort Terminal)' : city === 'Kandy' ? '(Goods Shed)' : ''}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Travel Date */}
              <div className="md:col-span-3 space-y-1.5">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" /> Journey Date
                </label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                  id="search-date-input"
                />
              </div>
            </div>

            {/* Bottom Row: Category & Highway Filter + Submit Button */}
            <div className="pt-2 border-t border-slate-700/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Category Dropdown */}
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    id="search-category-select"
                  >
                    {BUS_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Highway Only Toggle */}
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-700 cursor-pointer hover:bg-slate-900">
                  <input
                    type="checkbox"
                    checked={highwayOnly}
                    onChange={(e) => setHighwayOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-sky-500 focus:ring-sky-400 bg-slate-800 border-slate-600"
                    id="search-highway-only-checkbox"
                  />
                  <span>{t('expresswayOnly')} (E01/E03/E04)</span>
                </label>
              </div>

              {/* Search Submit CTA */}
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-sky-900/40 transition-transform active:scale-95 flex items-center justify-center gap-2"
                id="search-submit-btn"
              >
                <Search className="w-4 h-4 text-slate-950 stroke-[3]" /> {t('searchBuses')}
              </button>
            </div>
          </form>

          {/* Quick Route Shortcut Chips */}
          <div className="mt-5 pt-4 border-t border-slate-700/60 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-sky-400" /> {t('popularRoutes')}:
            </span>

            <button
              onClick={() => {
                setFromCity('Colombo');
                setToCity('Galle');
                onQuickRouteSelect('Colombo', 'Galle');
              }}
              className="px-3 py-1 rounded-full bg-sky-900/40 hover:bg-sky-800/80 border border-sky-700/50 text-sky-200 text-xs font-medium transition-colors"
            >
              Colombo ↔ Galle (Highway)
            </button>

            <button
              onClick={() => {
                setFromCity('Colombo');
                setToCity('Kandy');
                onQuickRouteSelect('Colombo', 'Kandy');
              }}
              className="px-3 py-1 rounded-full bg-emerald-900/40 hover:bg-emerald-800/80 border border-emerald-700/50 text-emerald-200 text-xs font-medium transition-colors"
            >
              Colombo ↔ Kandy (A1)
            </button>

            <button
              onClick={() => {
                setFromCity('Colombo');
                setToCity('Jaffna');
                onQuickRouteSelect('Colombo', 'Jaffna');
              }}
              className="px-3 py-1 rounded-full bg-indigo-900/40 hover:bg-indigo-800/80 border border-indigo-700/50 text-indigo-200 text-xs font-medium transition-colors"
            >
              Colombo ↔ Jaffna (Night Express)
            </button>

            <button
              onClick={() => {
                setFromCity('Colombo');
                setToCity('Nuwara Eliya');
                onQuickRouteSelect('Colombo', 'Nuwara Eliya');
              }}
              className="px-3 py-1 rounded-full bg-amber-900/40 hover:bg-amber-800/80 border border-amber-700/50 text-amber-200 text-xs font-medium transition-colors"
            >
              Colombo ↔ Nuwara Eliya
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

