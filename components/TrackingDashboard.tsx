'use client';

import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Navigation,
  Gauge,
  Thermometer,
  Users,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Bus,
  RefreshCw,
  PhoneCall,
  ShieldAlert,
  Share2,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BusRoute, SAMPLE_BUS_ROUTES } from '@/lib/busData';

interface TrackingDashboardProps {
  initialBusId?: string;
  onBookBus: (bus: BusRoute) => void;
}

export default function TrackingDashboard({ initialBusId, onBookBus }: TrackingDashboardProps) {
  const trackedBuses = SAMPLE_BUS_ROUTES.filter((b) => b.isLiveTracked);
  const [selectedBusId, setSelectedBusId] = useState<string>(
    initialBusId || trackedBuses[0]?.id || SAMPLE_BUS_ROUTES[0].id
  );
  const currentBus = trackedBuses.find((b) => b.id === selectedBusId) || trackedBuses[0];
  const [liveProgress, setLiveProgress] = useState<number>(() => currentBus?.trackingInfo.progressPercent || 50);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // Animated progress loop for smooth moving bus visual
  useEffect(() => {
    if (!currentBus || !isSimulating) return;

    const interval = setInterval(() => {
      setLiveProgress((prev) => {
        if (prev >= 98) return 10;
        return prev + 0.3;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentBus, isSimulating]);

  if (!currentBus) {
    return <div className="p-8 text-center text-slate-400">No live tracking buses currently available.</div>;
  }

  const { trackingInfo } = currentBus;

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Title Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/30">
                National Telematics Network
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Live Real-Time GPS Tracking Dashboard
            </h1>
            <p className="text-sm text-slate-400">
              Monitor speed, highway position, delay alerts, and seat capacity for active Sri Lankan express coaches.
            </p>
          </div>

          {/* Bus Selector */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={selectedBusId}
                onChange={(e) => setSelectedBusId(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer shadow-lg"
                id="live-bus-selector"
              >
                {trackedBuses.map((bus) => (
                  <option key={bus.id} value={bus.id}>
                    {bus.routeNumber} ({bus.busNumber}) - {bus.fromCity} to {bus.toCity}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`p-2.5 rounded-xl border font-semibold text-xs flex items-center gap-1.5 shadow-md transition-colors ${
                isSimulating
                  ? 'bg-emerald-900/40 text-emerald-300 border-emerald-700/60'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
              title="Toggle Live GPS Ping Stream"
            >
              <RefreshCw className={`w-4 h-4 ${isSimulating ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isSimulating ? 'GPS Pulse Active' : 'Paused'}</span>
            </button>
          </div>
        </div>

        {/* Top Highlight Banner Card */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-800/90 to-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Bus Info Details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-black bg-sky-500 text-slate-950 px-3 py-1 rounded-xl shadow">
                  {currentBus.routeNumber}
                </span>
                <span className="text-xs font-bold text-slate-300 bg-slate-700/80 px-2.5 py-1 rounded-lg border border-slate-600">
                  Reg: {currentBus.busNumber}
                </span>
                <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {currentBus.operator}
                </span>
                {currentBus.highway && (
                  <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30">
                    Highway Express
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <span>{currentBus.fromCity}</span>
                  <ChevronRight className="w-5 h-5 text-sky-400" />
                  <span>{currentBus.toCity}</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Terminal: {currentBus.fromTerminal} → {currentBus.toTerminal}
                </p>
              </div>

              {/* Status pill */}
              <div className="flex items-center gap-3 pt-1">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${
                    currentBus.currentStatus.includes('Delayed')
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {currentBus.currentStatus.includes('Delayed') ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                  <span>Status: {currentBus.currentStatus}</span>
                </div>

                {currentBus.delayReason && (
                  <span className="text-xs text-amber-200/90 font-medium italic">
                    Note: {currentBus.delayReason}
                  </span>
                )}
              </div>
            </div>

            {/* Quick Action & Seat Availability */}
            <div className="lg:col-span-5 bg-slate-900/80 border border-slate-700/80 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 border-b border-slate-800 pb-2">
                <span>Trip Schedule</span>
                <span className="text-sky-400">
                  {currentBus.departureTime} - {currentBus.arrivalTime} ({currentBus.duration})
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Seats Available:</span>
                <span className="font-bold text-emerald-400">
                  {currentBus.availableSeats} of {currentBus.totalSeats} seats
                </span>
              </div>

              {/* Progress bar for seats */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${((currentBus.totalSeats - currentBus.availableSeats) / currentBus.totalSeats) * 100}%`,
                  }}
                />
              </div>

              <button
                onClick={() => onBookBus(currentBus)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-transform active:scale-95 flex items-center justify-center gap-1.5"
                id="live-track-book-btn"
              >
                Book Available Seats ({currentBus.priceLKR} LKR)
              </button>
            </div>
          </div>
        </div>

        {/* Gauges Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3 shadow-lg">
            <div className="p-3 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
              <Gauge className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Current Speed</p>
              <p className="text-xl font-extrabold text-white">{trackingInfo.speedKmH} <span className="text-xs font-normal text-slate-400">km/h</span></p>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3 shadow-lg">
            <div className="p-3 bg-teal-500/20 text-teal-400 rounded-xl border border-teal-500/30">
              <Thermometer className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Cabin Temp</p>
              <p className="text-xl font-extrabold text-white">{trackingInfo.temperatureC}°C <span className="text-xs font-normal text-slate-400">AC Climate</span></p>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3 shadow-lg">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">ETA Next Stop</p>
              <p className="text-sm font-bold text-amber-300">{trackingInfo.etaNextStop}</p>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex items-center gap-3 shadow-lg">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Passenger Load</p>
              <p className="text-xl font-extrabold text-white">
                {currentBus.totalSeats - currentBus.availableSeats}/{currentBus.totalSeats}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Map Route Section */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-700 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Navigation className="w-5 h-5 text-sky-400" />
                Live Highway Progress Map
              </h3>
              <p className="text-xs text-slate-400">
                Location: <span className="text-sky-300 font-semibold">{trackingInfo.currentLocationName}</span>
              </p>
            </div>
            <div className="text-right text-xs font-bold text-slate-300">
              <span>{trackingInfo.distanceCoveredKm} km traveled</span>
              <span className="text-slate-500 mx-1">/</span>
              <span className="text-slate-400">{trackingInfo.distanceRemainingKm} km remaining</span>
            </div>
          </div>

          {/* Interactive Graphic Highway Route Progress Line */}
          <div className="relative pt-8 pb-12 px-4 sm:px-8 bg-slate-950/70 rounded-2xl border border-slate-800 overflow-hidden">
            {/* Background Grid Pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(#0284c7 1px, transparent 1px)`,
                backgroundSize: '16px 16px',
              }}
            />

            {/* Expressway Path Line */}
            <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden mb-8 border border-slate-700">
              {/* Active Progress Filler */}
              <div
                className="h-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, Math.max(0, liveProgress))}%` }}
              />
            </div>

            {/* Moving Bus Pin Icon */}
            <div
              className="absolute top-4 -translate-x-1/2 transition-all duration-700 z-20 flex flex-col items-center"
              style={{ left: `${Math.min(95, Math.max(5, liveProgress))}%` }}
            >
              <div className="bg-emerald-500 text-slate-950 px-2.5 py-1 rounded-full font-black text-[10px] shadow-lg flex items-center gap-1 border border-emerald-300 animate-bounce">
                <Bus className="w-3.5 h-3.5" />
                <span>{currentBus.busNumber}</span>
              </div>
              <div className="w-3 h-3 bg-emerald-400 rotate-45 -mt-1 shadow-md" />
            </div>

            {/* Waypoint Nodes along the route */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 relative z-10 pt-2">
              {currentBus.stops.map((stop, idx) => {
                const isPassed = idx < currentBus.stops.length * (liveProgress / 100);
                return (
                  <div
                    key={stop.stopName}
                    className={`p-3 rounded-xl border text-xs transition-all ${
                      isPassed
                        ? 'bg-slate-900/90 border-emerald-500/50 text-slate-200'
                        : 'bg-slate-900/40 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span className={isPassed ? 'text-emerald-300' : 'text-slate-400'}>
                        {stop.city}
                      </span>
                      <span className="text-[10px] font-mono opacity-80">{stop.time}</span>
                    </div>
                    <p className="text-[11px] truncate opacity-90">{stop.stopName}</p>
                    <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/80 pt-1">
                      <span>Fare stage:</span>
                      <span className="font-semibold text-slate-300">{stop.stageFareLKR} LKR</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Telemetry Footer Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
              <Radio className="w-5 h-5 text-sky-400 animate-pulse" />
              <div>
                <p className="font-bold text-slate-200">GPS Ping Rate</p>
                <p className="text-slate-400 text-[11px]">Sub-second updates via NTC satellite transponder</p>
              </div>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
              <PhoneCall className="w-5 h-5 text-amber-400" />
              <div>
                <p className="font-bold text-slate-200">Bus Operator Desk</p>
                <p className="text-slate-400 text-[11px]">{currentBus.operator} (+94 11 234 5678)</p>
              </div>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="font-bold text-slate-200">Safety & Speed Limiter</p>
                <p className="text-slate-400 text-[11px]">Regulated by Sri Lanka NTC Expressway Directive</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
