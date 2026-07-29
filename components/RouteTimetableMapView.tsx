'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Bus,
  Zap,
  Filter,
  Calendar,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Ticket,
  Navigation,
  Star,
  CheckCircle2,
  Layers,
  ArrowRightLeft,
  Search,
  Map,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import dynamic from 'next/dynamic';
import { BusRoute, Stopover, SAMPLE_BUS_ROUTES } from '@/lib/busData';

const RouteMapView = dynamic(() => import('./RouteMapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] sm:h-[400px] bg-slate-900 border border-slate-800 rounded-3xl flex items-center justify-center text-slate-400 text-xs font-bold">
      Loading Interactive Map...
    </div>
  ),
});

interface RouteTimetableMapViewProps {
  bus: BusRoute;
  onBack: () => void;
  onSelectBookBus: (bus: BusRoute) => void;
  onSelectTrackBus?: (bus: BusRoute) => void;
}

export interface TimetableTrip {
  tripId: string;
  departureTime: string;
  arrivalTime: string;
  timeOfDay: 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
  operator: string;
  busNumber: string;
  busModel: string;
  categoryTag: string;
  totalSeats: number;
  availableSeats: number;
  fareLKR: number;
  stops: Stopover[];
}

// Helper to generate full daily schedule trips for outward and return ways for the entire route
function generateFullTimetableTrips(baseBus: BusRoute, isReturn: boolean): TimetableTrip[] {
  const from = isReturn ? baseBus.toCity : baseBus.fromCity;
  const to = isReturn ? baseBus.fromCity : baseBus.toCity;

  // Search for any matching buses in SAMPLE_BUS_ROUTES
  const matchingBuses = SAMPLE_BUS_ROUTES.filter(
    (b) =>
      b.routeNumber === baseBus.routeNumber ||
      (b.fromCity === baseBus.fromCity && b.toCity === baseBus.toCity) ||
      (b.fromCity === baseBus.toCity && b.toCity === baseBus.fromCity)
  );

  const durMins = baseBus.durationMinutes || 180;

  // Complete schedule template across Morning, Afternoon, Evening, and Night
  const outwardTimes = [
    { depMins: 300, dep: '05:00 AM', tag: 'Early Morning Commuter', isSltb: true },
    { depMins: 345, dep: '05:45 AM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 390, dep: '06:30 AM', tag: 'Super Luxury Coach', isSltb: false },
    { depMins: 435, dep: '07:15 AM', tag: 'SLTB Express Red Bus', isSltb: true },
    { depMins: 480, dep: '08:00 AM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 525, dep: '08:45 AM', tag: 'Expressway Super Luxury', isSltb: false },
    { depMins: 570, dep: '09:30 AM', tag: 'SLTB AC Intercity', isSltb: true },
    { depMins: 630, dep: '10:30 AM', tag: 'Semi Deluxe Express', isSltb: false },
    { depMins: 690, dep: '11:30 AM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 765, dep: '12:45 PM', tag: 'SLTB Red Bus Normal', isSltb: true },
    { depMins: 840, dep: '02:00 PM', tag: 'Super Luxury Coach', isSltb: false },
    { depMins: 915, dep: '03:15 PM', tag: 'SLTB AC Intercity', isSltb: true },
    { depMins: 990, dep: '04:30 PM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 1065, dep: '05:45 PM', tag: 'Expressway Super Luxury', isSltb: false },
    { depMins: 1140, dep: '07:00 PM', tag: 'SLTB Express Red Bus', isSltb: true },
    { depMins: 1230, dep: '08:30 PM', tag: 'Night Sleeper / AC Express', isSltb: false },
    { depMins: 1320, dep: '10:00 PM', tag: 'Late Night Luxury Express', isSltb: false },
  ];

  const returnTimes = [
    { depMins: 315, dep: '05:15 AM', tag: 'Early Morning Return', isSltb: true },
    { depMins: 360, dep: '06:00 AM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 405, dep: '06:45 AM', tag: 'Super Luxury Coach', isSltb: false },
    { depMins: 450, dep: '07:30 AM', tag: 'SLTB Express Red Bus', isSltb: true },
    { depMins: 510, dep: '08:30 AM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 585, dep: '09:45 AM', tag: 'Expressway Super Luxury', isSltb: false },
    { depMins: 660, dep: '11:00 AM', tag: 'SLTB AC Intercity', isSltb: true },
    { depMins: 750, dep: '12:30 PM', tag: 'Semi Deluxe Express', isSltb: false },
    { depMins: 825, dep: '01:45 PM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 900, dep: '03:00 PM', tag: 'SLTB Red Bus Normal', isSltb: true },
    { depMins: 975, dep: '04:15 PM', tag: 'Super Luxury Coach', isSltb: false },
    { depMins: 1050, dep: '05:30 PM', tag: 'SLTB AC Intercity', isSltb: true },
    { depMins: 1140, dep: '07:00 PM', tag: 'Intercity AC Express', isSltb: false },
    { depMins: 1230, dep: '08:30 PM', tag: 'Night Sleeper / AC Express', isSltb: false },
    { depMins: 1320, dep: '10:00 PM', tag: 'Late Night Luxury Express', isSltb: false },
  ];

  const timesList = isReturn ? returnTimes : outwardTimes;

  const baseStops = baseBus.stops && baseBus.stops.length > 0 ? baseBus.stops : [
    { city: from, stopName: `${from} Bus Stand`, time: '00:00', stageFareLKR: 0 },
    { city: 'Midpoint', stopName: 'Expressway Interchange', time: '+0:35', stageFareLKR: Math.round(baseBus.priceLKR * 0.6) },
    { city: to, stopName: `${to} Central Terminal`, time: baseBus.duration, stageFareLKR: baseBus.priceLKR },
  ];

  const stopsForDirection = isReturn ? [...baseStops].reverse() : baseStops;

  return timesList.map((t, idx) => {
    // Arrival calculation
    const arrMinutes = (t.depMins + durMins) % 1440;
    const arrHours24 = Math.floor(arrMinutes / 60);
    const arrMins = arrMinutes % 60;
    const arrPeriod = arrHours24 >= 12 ? 'PM' : 'AM';
    const arrHour12 = arrHours24 % 12 === 0 ? 12 : arrHours24 % 12;
    const formattedArr = `${arrHour12.toString().padStart(2, '0')}:${arrMins.toString().padStart(2, '0')} ${arrPeriod}`;

    // Time of day classification
    let timeOfDay: 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT' = 'MORNING';
    if (t.depMins >= 300 && t.depMins < 720) timeOfDay = 'MORNING';
    else if (t.depMins >= 720 && t.depMins < 1020) timeOfDay = 'AFTERNOON';
    else if (t.depMins >= 1020 && t.depMins < 1260) timeOfDay = 'EVENING';
    else timeOfDay = 'NIGHT';

    const matchedBus = matchingBuses[idx % matchingBuses.length] || baseBus;
    const operator = t.isSltb
      ? 'Sri Lanka Transport Board (SLTB)'
      : matchedBus.operator || 'Wayamba Express Lines';

    const busNumber = t.isSltb
      ? `NA-${4000 + ((idx * 17) % 800)}`
      : `NC-${7000 + ((idx * 23) % 800)}`;

    const fare = t.isSltb && !baseBus.highway
      ? Math.round(baseBus.priceLKR * 0.72)
      : baseBus.priceLKR;

    return {
      tripId: `trip-${isReturn ? 'ret' : 'fwd'}-${idx + 1}`,
      departureTime: t.dep,
      arrivalTime: formattedArr,
      timeOfDay,
      operator,
      busNumber,
      busModel: t.isSltb ? 'Ashok Leyland Viking Red Bus' : matchedBus.busModel || 'Yutong ZK AC Coach',
      categoryTag: baseBus.highway ? 'Expressway Super Luxury' : t.tag,
      totalSeats: baseBus.totalSeats || 45,
      availableSeats: ((idx * 7) % 25) + 6,
      fareLKR: fare,
      stops: stopsForDirection,
    };
  });
}

export default function RouteTimetableMapView({
  bus,
  onBack,
  onSelectBookBus,
  onSelectTrackBus,
}: RouteTimetableMapViewProps) {
  const [isReturnWay, setIsReturnWay] = useState(false);
  const [expandedTripId, setExpandedTripId] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState<'ALL' | 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Active Origin & Destination
  const activeFromCity = isReturnWay ? bus.toCity : bus.fromCity;
  const activeToCity = isReturnWay ? bus.fromCity : bus.toCity;
  const activeFromTerminal = isReturnWay ? bus.toTerminal : bus.fromTerminal;
  const activeToTerminal = isReturnWay ? bus.fromTerminal : bus.toTerminal;

  // Generate Trips for selected direction
  const allTrips = useMemo(() => {
    return generateFullTimetableTrips(bus, isReturnWay);
  }, [bus, isReturnWay]);

  // Filtered trips
  const filteredTrips = useMemo(() => {
    return allTrips.filter((trip) => {
      if (timeFilter !== 'ALL' && trip.timeOfDay !== timeFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        return (
          trip.departureTime.toLowerCase().includes(q) ||
          trip.operator.toLowerCase().includes(q) ||
          trip.busNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allTrips, timeFilter, searchTerm]);

  const totalPages = Math.ceil(filteredTrips.length / pageSize) || 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedTrips = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredTrips.slice(start, start + pageSize);
  }, [filteredTrips, safeCurrentPage, pageSize]);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleTimeFilterChange = (filter: 'ALL' | 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT') => {
    setTimeFilter(filter);
    setCurrentPage(1);
  };

  const handleDirectionToggle = (returnWay: boolean) => {
    setIsReturnWay(returnWay);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setTimeout(() => {
        document.getElementById('timetable-schedule-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  const toggleTripStops = (tripId: string) => {
    setExpandedTripId((prev) => (prev === tripId ? null : tripId));
  };

  const handleToggleMap = () => {
    const nextState = !showMap;
    setShowMap(nextState);
    if (nextState) {
      setTimeout(() => {
        document.getElementById('route-leaflet-map-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleBookTrip = (trip: TimetableTrip) => {
    // Construct modified bus object with specific trip departure/arrival
    const tripBus: BusRoute = {
      ...bus,
      departureTime: trip.departureTime,
      arrivalTime: trip.arrivalTime,
      fromCity: activeFromCity,
      toCity: activeToCity,
      fromTerminal: activeFromTerminal,
      toTerminal: activeToTerminal,
      busNumber: trip.busNumber,
      operator: trip.operator,
      availableSeats: trip.availableSeats,
      stops: trip.stops,
    };
    onSelectBookBus(tripBus);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors border border-slate-700"
            id="timetable-back-btn"
          >
            <ArrowLeft className="w-4 h-4 text-sky-400" />
            <span>Back to Schedules</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleMap}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all border ${
                showMap
                  ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-950/50'
                  : 'bg-slate-800 hover:bg-slate-700 text-sky-400 border-slate-700'
              }`}
              id="timetable-map-btn-top"
            >
              <Map className="w-3.5 h-3.5 shrink-0" />
              <span>{showMap ? 'Hide Map' : 'View Route Map'}</span>
            </button>

            <span className="text-xs font-extrabold bg-sky-500 text-slate-950 px-2.5 py-1 rounded-lg">
              Route {bus.routeNumber}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* HEADER ROUTE SUMMARY CARD */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black bg-blue-600 text-white px-3 py-1 rounded-lg">
                  {bus.routeNumber}
                </span>
                {bus.highway && (
                  <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-0.5 rounded-lg border border-amber-500/30 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Expressway Route
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                <span>{activeFromCity}</span>
                <span className="text-sky-400">↔</span>
                <span>{activeToCity}</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                Route {bus.routeNumber} Master Schedule • {activeFromTerminal} to {activeToTerminal} • {bus.stops.length || 4} Intermediate Stage Stops
              </p>
            </div>

            {/* Stats Overview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">First Bus</p>
                <p className="text-base font-black text-sky-400 mt-0.5">
                  {allTrips[0]?.departureTime || '05:00 AM'}
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Last Bus</p>
                <p className="text-base font-black text-amber-400 mt-0.5">
                  {allTrips[allTrips.length - 1]?.departureTime || '10:00 PM'}
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Daily Trips</p>
                <p className="text-base font-black text-indigo-400 mt-0.5">{allTrips.length} Trips/Day</p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Semi Luxury Fare</p>
                <p className="text-base font-black text-amber-300 mt-0.5">
                  Rs. {bus.highway ? Math.round(bus.priceLKR * 0.72) : Math.round(bus.priceLKR * 0.80)}
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Luxury AC Fare</p>
                <p className="text-base font-black text-emerald-300 mt-0.5">
                  Rs. {bus.priceLKR}
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 text-center">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Est. Distance</p>
                <p className="text-base font-black text-slate-300 mt-0.5">
                  {bus.highway ? '120.00 km' : '175.00 km'}
                </p>
              </div>
            </div>
          </div>

          {/* Alert Banner */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3 px-4 flex items-center gap-3 text-xs text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Times may vary due to highway toll interchange traffic, weather conditions, or scheduled maintenance.
            </span>
          </div>

          {/* DIRECTION TOGGLE TABS & VIEW MAP BUTTON */}
          <div className="pt-2 border-t border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ArrowRightLeft className="w-3.5 h-3.5 text-sky-400" /> Select Travel Direction:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                  <button
                    onClick={() => handleDirectionToggle(false)}
                    className={`py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                      !isReturnWay
                        ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-950/50 border border-sky-400'
                        : 'bg-transparent text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                    id="direction-outward-btn"
                  >
                    <span>OUTWARD: {bus.fromCity}</span>
                    <span>→</span>
                    <span>{bus.toCity}</span>
                  </button>

                  <button
                    onClick={() => handleDirectionToggle(true)}
                    className={`py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                      isReturnWay
                        ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-950/50 border border-amber-300'
                        : 'bg-transparent text-slate-300 hover:text-white hover:bg-slate-900'
                    }`}
                    id="direction-return-btn"
                  >
                    <span>RETURN: {bus.toCity}</span>
                    <span>→</span>
                    <span>{bus.fromCity}</span>
                  </button>
                </div>
              </div>

              {/* View Map Button at header card */}
              <button
                onClick={handleToggleMap}
                className={`py-3 px-5 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 border self-stretch sm:self-end shrink-0 ${
                  showMap
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-lg shadow-sky-950/50'
                    : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border-sky-500/30 hover:border-sky-400'
                }`}
                id="header-toggle-map-btn"
              >
                <Map className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{showMap ? 'Hide Route Map' : 'View Interactive Route Map'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* TIMETABLE SCHEDULE LIST SECTION (AT TOP) */}
        <div className="space-y-4 pt-2" id="timetable-schedule-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span>Full Daily Timetable ({filteredTrips.length} Trips)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Showing scheduled departures for <span className="font-bold text-sky-300">{activeFromCity} → {activeToCity}</span>
              </p>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter by time/bus..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 w-44"
                />
              </div>

              {/* Time of Day Filter Chips */}
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 text-[11px]">
                {(['ALL', 'MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => handleTimeFilterChange(tf)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                      timeFilter === tf
                        ? 'bg-sky-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* TRIPS LIST CARDS */}
          {filteredTrips.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
              No trips match your filter criteria. Try clearing search filters.
            </div>
          ) : (
            <div className="space-y-3">
              {paginatedTrips.map((trip) => {
                const isExpanded = expandedTripId === trip.tripId;

                return (
                  <div
                    key={trip.tripId}
                    className="bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-4 sm:p-5 shadow-xl transition-all space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Left: Time & Journey Timeline */}
                      <div className="flex items-center gap-4 sm:gap-6 flex-1">
                        {/* Departure Time */}
                        <div className="min-w-[90px]">
                          <span className="text-xl sm:text-2xl font-black text-white tracking-tight block">
                            {trip.departureTime}
                          </span>
                          <span className="text-[10px] font-extrabold text-sky-400 uppercase tracking-wider block">
                            {trip.timeOfDay}
                          </span>
                        </div>

                        {/* Journey Duration Bar */}
                        <div className="flex-1 max-w-xs space-y-1">
                          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                            <span>{activeFromCity}</span>
                            <span className="text-emerald-400">{bus.duration}</span>
                            <span>{activeToCity}</span>
                          </div>

                          <div className="w-full flex items-center justify-center gap-1 my-1">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                            <div className="h-[2px] w-full bg-emerald-500/80" />
                            <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                          </div>

                          <p className="text-[10px] text-slate-500 text-center font-medium">
                            {trip.stops.length} Stage Stops
                          </p>
                        </div>

                        {/* Arrival Time */}
                        <div className="min-w-[90px] text-right">
                          <span className="text-xl sm:text-2xl font-black text-white tracking-tight block">
                            {trip.arrivalTime}
                          </span>
                          <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-wider block">
                            EST. ARRIVAL
                          </span>
                        </div>
                      </div>

                      {/* Middle: Route Number, Expressway & Fare Amount */}
                      <div className="lg:border-l lg:border-r border-slate-800 lg:px-6 flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-black bg-blue-600 text-white px-3 py-1 rounded-lg">
                          Route {bus.routeNumber}
                        </span>
                        {bus.highway ? (
                          <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30 flex items-center gap-1">
                            <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Expressway
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                            Normal Highway
                          </span>
                        )}
                        <span className="text-xs font-black text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                          Fare: LKR {trip.fareLKR}
                        </span>
                      </div>

                      {/* Right: Actions (View Stops only) */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => toggleTripStops(trip.tripId)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border ${
                            isExpanded
                              ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                          }`}
                          id={`toggle-stops-${trip.tripId}`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-sky-400" />
                          <span>View Stops & Fares</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* EXPANDABLE INTERMEDIATE STOPS TIMELINE */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pt-3 border-t border-slate-800 overflow-hidden"
                        >
                          <p className="text-xs font-extrabold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5" /> En-Route Stage Stop Timings & Fares:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                            {trip.stops.map((stop, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-between"
                              >
                                <div>
                                  <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                                    <span className="truncate">{stop.stopName || stop.city}</span>
                                    <span className="text-[10px] text-emerald-400 font-mono">
                                      {stop.time}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-slate-400">{stop.city}</p>
                                </div>

                                <div className="mt-2 pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px]">
                                  <span className="text-slate-500 font-medium">Stage Fare:</span>
                                  <span className="font-bold text-amber-300">
                                    LKR {stop.stageFareLKR || trip.fareLKR}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* TIMETABLE PAGINATION CONTROLS BAR */}
          {filteredTrips.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 shadow-lg">
              {/* Page count indicator */}
              <div className="text-xs text-slate-400 font-medium">
                Showing <span className="font-extrabold text-white">{Math.min((safeCurrentPage - 1) * pageSize + 1, filteredTrips.length)}</span>–
                <span className="font-extrabold text-white">{Math.min(safeCurrentPage * pageSize, filteredTrips.length)}</span> of{' '}
                <span className="font-extrabold text-sky-400">{filteredTrips.length}</span> scheduled departures
              </div>

              {/* Page Number Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                <button
                  onClick={() => handlePageChange(safeCurrentPage - 1)}
                  disabled={safeCurrentPage === 1}
                  className="p-2 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="Previous Page"
                  id="pagination-prev-btn"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`min-w-[36px] h-9 px-3 rounded-xl text-xs font-black transition-all border ${
                      safeCurrentPage === pageNum
                        ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-950/50'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                    id={`pagination-page-${pageNum}`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(safeCurrentPage + 1)}
                  disabled={safeCurrentPage === totalPages}
                  className="p-2 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  aria-label="Next Page"
                  id="pagination-next-btn"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Page Size Selector */}
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-bold">Per Page:</span>
                <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1">
                  {[5, 10, 15].map((size) => (
                    <button
                      key={size}
                      onClick={() => handlePageSizeChange(size)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-all ${
                        pageSize === size
                          ? 'bg-sky-500 text-slate-950 font-black'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      id={`pagination-size-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* INTERACTIVE LEAFLET ROUTE MAP (AT BOTTOM) */}
        <div id="route-leaflet-map-section" className="pt-4">
          <AnimatePresence>
            {showMap ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between mb-2 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Navigation className="w-5 h-5 text-sky-400" />
                      <span>Interactive Leaflet Route & Stop Map</span>
                    </h2>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">
                      {isReturnWay ? `Direction: ${bus.toCity} to ${bus.fromCity}` : `Direction: ${bus.fromCity} to ${bus.toCity}`}
                    </p>
                  </div>

                  <button
                    onClick={() => setShowMap(false)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors border border-slate-700"
                  >
                    Hide Map
                  </button>
                </div>

                <RouteMapView
                  fromCity={bus.fromCity}
                  toCity={bus.toCity}
                  fromTerminal={bus.fromTerminal}
                  toTerminal={bus.toTerminal}
                  stops={bus.stops}
                  routePath={bus.trackingInfo?.routePath || []}
                  routeNumber={bus.routeNumber}
                  highway={bus.highway}
                  isReturnWay={isReturnWay}
                />
              </motion.div>
            ) : (
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mx-auto">
                  <Map className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Interactive Leaflet Route & Stop Map</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                    View GPS route alignment, highway interchanges, and intermediate stop station markers on the interactive map.
                  </p>
                </div>
                <button
                  onClick={handleToggleMap}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs shadow-lg shadow-sky-950/50 transition-all flex items-center gap-2 mx-auto"
                >
                  <Map className="w-4 h-4" />
                  <span>Show Route Map on Bottom</span>
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
