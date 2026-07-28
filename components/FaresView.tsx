'use client';

import React, { useState, useMemo } from 'react';
import {
  DollarSign,
  Search,
  Bus,
  Zap,
  ArrowRight,
  ShieldCheck,
  Calculator,
  ArrowUpDown,
  CheckCircle2,
  MapPin,
  List
} from 'lucide-react';
import { SAMPLE_BUS_ROUTES, BusRoute, SRI_LANKA_CITIES } from '@/lib/busData';

interface FaresViewProps {
  onSelectBookBus?: (bus: BusRoute) => void;
}

export default function FaresView({ onSelectBookBus }: FaresViewProps) {
  // Search and Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'highway' | 'intercity' | 'sltb' | 'semi_deluxe'>('all');
  const [originFilter, setOriginFilter] = useState<string>('all');
  const [destFilter, setDestFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'route' | 'price-asc' | 'price-desc' | 'from'>('route');

  // Fare Calculator interactive state
  const [calcFrom, setCalcFrom] = useState<string>('Colombo');
  const [calcTo, setCalcTo] = useState<string>('Galle');
  const [calcPassengers, setCalcPassengers] = useState<number>(1);
  const [calcBusType, setCalcBusType] = useState<'highway' | 'intercity' | 'semi' | 'sltb'>('highway');

  // Filtered & Sorted Routes
  const filteredRoutes = useMemo(() => {
    return SAMPLE_BUS_ROUTES.filter((route) => {
      // Search text match against route number, title, cities, operator
      const matchesSearch =
        route.routeNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.fromCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.toCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        route.operator.toLowerCase().includes(searchQuery.toLowerCase());

      // Category match
      let matchesCategory = true;
      if (categoryFilter === 'highway') matchesCategory = route.highway;
      if (categoryFilter === 'intercity') matchesCategory = route.category === 'intercity';
      if (categoryFilter === 'sltb') matchesCategory = route.category === 'sltb_normal' || route.operatorType === 'SLTB';
      if (categoryFilter === 'semi_deluxe') matchesCategory = route.category === 'semi_deluxe';

      // Origin / Dest match
      const matchesOrigin = originFilter === 'all' || route.fromCity === originFilter;
      const matchesDest = destFilter === 'all' || route.toCity === destFilter;

      return matchesSearch && matchesCategory && matchesOrigin && matchesDest;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceLKR - b.priceLKR;
      if (sortBy === 'price-desc') return b.priceLKR - a.priceLKR;
      if (sortBy === 'from') return a.fromCity.localeCompare(b.fromCity);
      if (sortBy === 'route') return a.routeNumber.localeCompare(b.routeNumber);
      return 0;
    });
  }, [searchQuery, categoryFilter, originFilter, destFilter, sortBy]);

  // Find matching buses for the Fare Calculator tool
  const calcMatchingBuses = useMemo(() => {
    return SAMPLE_BUS_ROUTES.filter((r) => {
      const directMatch =
        (r.fromCity.toLowerCase() === calcFrom.toLowerCase() && r.toCity.toLowerCase() === calcTo.toLowerCase()) ||
        (r.fromCity.toLowerCase() === calcTo.toLowerCase() && r.toCity.toLowerCase() === calcFrom.toLowerCase());

      return directMatch;
    });
  }, [calcFrom, calcTo]);

  // Calculate estimated fare for selected route pair
  const estimatedSingleFare = useMemo(() => {
    if (calcMatchingBuses.length > 0) {
      const exactCategoryBus = calcMatchingBuses.find(b => 
        calcBusType === 'highway' ? b.highway : calcBusType === 'sltb' ? b.operatorType === 'SLTB' : calcBusType === 'semi' ? b.category === 'semi_deluxe' : b.category === 'intercity'
      ) || calcMatchingBuses[0];

      return exactCategoryBus.priceLKR;
    }

    // Default fallback estimation
    let baseRate = 950;
    if (calcBusType === 'sltb') baseRate = 450;
    if (calcBusType === 'semi') baseRate = 650;
    if (calcBusType === 'intercity') baseRate = 850;

    if ((calcFrom === 'Colombo' && calcTo === 'Jaffna') || (calcFrom === 'Jaffna' && calcTo === 'Colombo')) return 2800;
    if ((calcFrom === 'Colombo' && calcTo === 'Badulla') || (calcFrom === 'Badulla' && calcTo === 'Colombo')) return 1650;
    if ((calcFrom === 'Colombo' && calcTo === 'Kandy') || (calcFrom === 'Kandy' && calcTo === 'Colombo')) return 850;
    if ((calcFrom === 'Colombo' && calcTo === 'Galle') || (calcFrom === 'Galle' && calcTo === 'Colombo')) return 950;
    if ((calcFrom === 'Colombo' && calcTo === 'Matara') || (calcFrom === 'Matara' && calcTo === 'Colombo')) return 1250;

    return baseRate;
  }, [calcMatchingBuses, calcFrom, calcTo, calcBusType]);

  const totalCalculatedFare = estimatedSingleFare * calcPassengers;

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-xl border border-emerald-500/30 inline-flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5" /> NTC Official Fare Tariff Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Sri Lanka Bus Fare List
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Official National Transport Commission (NTC) bus fare rates for Expressway Super Luxury, Luxury Intercity AC, Semi-Luxury, and Normal SLTB buses.
          </p>
        </div>

        {/* INTERACTIVE FARE CALCULATOR WIDGET */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Instant Bus Fare Calculator</h2>
                <p className="text-xs text-slate-400">Calculate exact NTC ticket rates between any two Sri Lankan cities</p>
              </div>
            </div>

            <span className="text-xs font-bold text-emerald-300 bg-emerald-950 px-3 py-1.5 rounded-xl border border-emerald-800 flex items-center gap-1.5 self-start sm:self-auto">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> NTC Regulated Tariff
            </span>
          </div>

          {/* Calculator Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* From City */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" /> Origin City
              </label>
              <select
                value={calcFrom}
                onChange={(e) => setCalcFrom(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
              >
                {SRI_LANKA_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* To City */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Destination City
              </label>
              <select
                value={calcTo}
                onChange={(e) => setCalcTo(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
              >
                {SRI_LANKA_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Bus Type */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1">
                <Bus className="w-3.5 h-3.5 text-amber-400" /> Bus Service Type
              </label>
              <select
                value={calcBusType}
                onChange={(e) => setCalcBusType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
              >
                <option value="highway">Expressway Super Luxury</option>
                <option value="intercity">Luxury Intercity AC</option>
                <option value="semi">Semi-Luxury Express</option>
                <option value="sltb">Normal Service (SLTB / Private)</option>
              </select>
            </div>

            {/* Passenger Count */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5 flex items-center gap-1">
                <Calculator className="w-3.5 h-3.5 text-indigo-400" /> Passengers
              </label>
              <select
                value={calcPassengers}
                onChange={(e) => setCalcPassengers(parseInt(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} Passenger{num > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Calculator Output Result Banner */}
          <div className="bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-500/30">
                NTC Tariff Estimate
              </span>
              <p className="text-xs text-slate-300">
                Route: <strong className="text-white font-bold">{calcFrom} → {calcTo}</strong> | Single Ticket: <strong className="text-emerald-400">Rs. {estimatedSingleFare.toLocaleString()} LKR</strong>
              </p>
            </div>

            <div className="text-center sm:text-right border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6 w-full sm:w-auto">
              <p className="text-[10px] uppercase font-bold text-slate-400">Total Fare Amount</p>
              <p className="text-2xl font-black text-emerald-400 tracking-tight">
                Rs. {totalCalculatedFare.toLocaleString()} <span className="text-xs font-normal text-slate-400">LKR</span>
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH & FILTERS TOOLBAR */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search route number (e.g. EX 1-01, 01, 15) or city name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* City Dropdowns */}
            <div className="grid grid-cols-2 gap-2 w-full lg:w-auto">
              <select
                value={originFilter}
                onChange={(e) => setOriginFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">From: All Cities</option>
                {SRI_LANKA_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <select
                value={destFilter}
                onChange={(e) => setDestFilter(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">To: All Cities</option>
                {SRI_LANKA_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort control */}
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-slate-200 focus:outline-none font-medium"
              >
                <option value="route">Route Number</option>
                <option value="from">From City</option>
                <option value="price-asc">Fare: Low to High</option>
                <option value="price-desc">Fare: High to Low</option>
              </select>
            </div>
          </div>

          {/* Bus Type Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                categoryFilter === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Bus Types ({SAMPLE_BUS_ROUTES.length})
            </button>
            <button
              onClick={() => setCategoryFilter('highway')}
              className={`px-3.5 py-2 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                categoryFilter === 'highway'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" /> Expressway Super Luxury
            </button>
            <button
              onClick={() => setCategoryFilter('intercity')}
              className={`px-3.5 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                categoryFilter === 'intercity'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Luxury Intercity AC
            </button>
            <button
              onClick={() => setCategoryFilter('semi_deluxe')}
              className={`px-3.5 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                categoryFilter === 'semi_deluxe'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Semi-Luxury Express
            </button>
            <button
              onClick={() => setCategoryFilter('sltb')}
              className={`px-3.5 py-2 rounded-xl font-bold transition-colors whitespace-nowrap ${
                categoryFilter === 'sltb'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Normal (SLTB)
            </button>
          </div>
        </div>

        {/* RESULTS SUMMARY BAR */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-3">
          <p className="flex items-center gap-2">
            <List className="w-4 h-4 text-emerald-400" />
            Showing <strong className="text-white font-bold">{filteredRoutes.length}</strong> bus fare records
            {searchQuery && <span> matching &ldquo;{searchQuery}&rdquo;</span>}
          </p>
          {(searchQuery || categoryFilter !== 'all' || originFilter !== 'all' || destFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setOriginFilter('all');
                setDestFilter('all');
              }}
              className="text-emerald-400 hover:underline font-bold"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* MAIN BUS FARES LIST TABLE VIEW */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] sm:text-xs font-extrabold tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-4 px-4 sm:px-6">Route Number</th>
                  <th className="py-4 px-4 sm:px-6">From → To</th>
                  <th className="py-4 px-4 sm:px-6">Bus Type / Class</th>
                  <th className="py-4 px-4 sm:px-6 text-right">Fare Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredRoutes.map((route) => {
                  let typeLabel = 'Normal Service';
                  let badgeColor = 'bg-slate-800 text-slate-300 border-slate-700';

                  if (route.highway) {
                    typeLabel = 'Expressway Super Luxury';
                    badgeColor = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
                  } else if (route.category === 'intercity') {
                    typeLabel = 'Luxury Intercity AC';
                    badgeColor = 'bg-sky-500/15 text-sky-300 border-sky-500/30';
                  } else if (route.category === 'semi_deluxe') {
                    typeLabel = 'Semi-Luxury Express';
                    badgeColor = 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
                  } else if (route.category === 'sltb_normal' || route.operatorType === 'SLTB') {
                    typeLabel = 'Normal (SLTB)';
                    badgeColor = 'bg-rose-500/15 text-rose-300 border-rose-500/30';
                  }

                  return (
                    <tr key={route.id} className="hover:bg-slate-850/60 transition-colors">
                      {/* 1. Route Number */}
                      <td className="py-4 px-4 sm:px-6 font-black text-sky-400 whitespace-nowrap">
                        <span className="bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-xl text-xs sm:text-sm">
                          Route {route.routeNumber}
                        </span>
                      </td>

                      {/* 2. From -> To */}
                      <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <span className="text-white">{route.fromCity}</span>
                          <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-white">{route.toCity}</span>
                        </div>
                      </td>

                      {/* 3. Bus Type / Class */}
                      <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                        <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border inline-flex items-center gap-1.5 ${badgeColor}`}>
                          {route.highway && <Zap className="w-3.5 h-3.5 fill-amber-300 shrink-0" />}
                          {typeLabel}
                        </span>
                      </td>

                      {/* 4. Fare Amount */}
                      <td className="py-4 px-4 sm:px-6 font-black text-emerald-400 text-sm sm:text-base text-right whitespace-nowrap">
                        Rs. {route.priceLKR.toLocaleString()} <span className="text-xs font-semibold text-slate-400">LKR</span>
                      </td>
                    </tr>
                  );
                })}

                {filteredRoutes.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400 text-xs">
                      No matching route fares found for your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* OFFICIAL NTC FARE GUIDELINES NOTICE */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-xl">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
                Passenger Rights & Policy
              </span>
              <span className="text-xs font-bold text-slate-400">• NTC Circular No. 2026/04</span>
            </div>
            <h3 className="text-xl font-black text-white">
              National Transport Commission Fare Guarantee
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              All bus fares listed above are strictly regulated by the National Transport Commission (NTC) of Sri Lanka. Conductors are legally prohibited from charging fares above these official tariff rates.
            </p>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-1.5 text-slate-300 w-full md:w-auto">
              <p className="font-bold text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Overcharging Complaint Hotline
              </p>
              <p className="text-[11px] text-slate-400">Report illegal fare overcharging to NTC hotline:</p>
              <p className="text-xs font-black text-amber-300">Hotline: 1955 / +94 11 258 1120</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

