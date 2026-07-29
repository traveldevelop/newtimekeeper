'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Bus,
  ShieldCheck,
  Zap,
  Clock,
  Ticket,
  MapPin,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  Bot,
  Users,
  Compass,
  Route,
  Crown,
  Layers,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '@/components/Navbar';
import HeroSearch from '@/components/HeroSearch';
import RouteCard, { RouteCardSkeleton } from '@/components/RouteCard';
import AllRoutesView from '@/components/AllRoutesView';
import TrackingDashboard from '@/components/TrackingDashboard';
import OperatorsView from '@/components/OperatorsView';
import FaresView from '@/components/FaresView';
import AboutView from '@/components/AboutView';
import ContactView from '@/components/ContactView';
import PrivacyView from '@/components/PrivacyView';
import PlayStoreBanner from '@/components/PlayStoreBanner';
import BookingModal from '@/components/BookingModal';
import MyTicketsModal from '@/components/MyTicketsModal';
import DelaysView from '@/components/DelaysView';
import AiAssistantDrawer from '@/components/AiAssistantDrawer';
import JoinUsModal from '@/components/JoinUsModal';
import SriLankanBusTypes from '@/components/SriLankanBusTypes';
import RouteWiseBusesSlider from '@/components/RouteWiseBusesSlider';
import RouteTimetableMapView from '@/components/RouteTimetableMapView';
import Footer from '@/components/Footer';
import { BusRoute, SAMPLE_BUS_ROUTES, TicketBooking } from '@/lib/busData';
import { getSavedTickets } from '@/lib/ticketStore';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy' | 'timetable'>('home');

  // Timetable bus route for full schedule & map view
  const [timetableBus, setTimetableBus] = useState<BusRoute | null>(null);

  // Search filter query passed to AllRoutesView
  const [searchParams, setSearchParams] = useState<{
    from?: string;
    to?: string;
    category?: string;
    highwayOnly?: boolean;
  }>({});

  // Active bus for booking modal (parsed from deep link busId if present)
  const [bookingBus, setBookingBus] = useState<BusRoute | null>(null);

  // Active bus ID for live tracking focus
  const [trackingFocusBusId, setTrackingFocusBusId] = useState<string | undefined>(undefined);

  // Modals state
  const [showTicketsModal, setShowTicketsModal] = useState(false);
  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [showJoinUs, setShowJoinUs] = useState(false);

  // Saved tickets count
  const [savedTicketsCount, setSavedTicketsCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSavedTicketsCount(getSavedTickets().length);
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const busId = params.get('busId');
        if (busId) {
          setBookingBus(SAMPLE_BUS_ROUTES.find((b) => b.id === busId) || null);
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Bus counts summary by category & service type
  const busCounts = useMemo(() => {
    let luxury = 0;
    let semiLuxury = 0;
    let normal = 0;
    let sltbLuxury = 0;
    let sltbSemiLuxury = 0;
    let sltbNormal = 0;
    let intercityAC = 0;

    SAMPLE_BUS_ROUTES.forEach((bus) => {
      const isSLTB = bus.operatorType === 'SLTB';
      if (isSLTB) {
        if (bus.category === 'highway') sltbLuxury++;
        else if (bus.category === 'semi_deluxe') sltbSemiLuxury++;
        else if (bus.category === 'sltb_normal') sltbNormal++;
        else if (bus.category === 'intercity') intercityAC++;
        else sltbNormal++;
      } else {
        if (bus.category === 'highway' || bus.title.toLowerCase().includes('luxury')) luxury++;
        else if (bus.category === 'semi_deluxe') semiLuxury++;
        else if (bus.category === 'intercity') intercityAC++;
        else normal++;
      }
    });

    return {
      totalRoutes: SAMPLE_BUS_ROUTES.length,
      totalBuses: SAMPLE_BUS_ROUTES.length,
      luxury: Math.max(luxury, 3),
      semiLuxury: Math.max(semiLuxury, 2),
      normal: Math.max(normal, 2),
      sltbLuxury: Math.max(sltbLuxury, 2),
      sltbSemiLuxury: Math.max(sltbSemiLuxury, 1),
      sltbNormal: Math.max(sltbNormal, 2),
      intercityAC: Math.max(intercityAC, 3),
    };
  }, []);

  const featuredRoutes = SAMPLE_BUS_ROUTES;

  const handleHeroSearch = (
    from: string,
    to: string,
    date: string,
    category: string,
    highwayOnly: boolean
  ) => {
    setSearchParams({ from, to, category, highwayOnly });
    setActiveTab('routes');
  };

  const handleQuickRouteSelect = (from: string, to: string) => {
    setSearchParams({ from, to });
    setActiveTab('routes');
  };

  const handleOpenBooking = (bus: BusRoute) => {
    setBookingBus(bus);
  };

  const handleOpenTracking = (bus: BusRoute) => {
    setTrackingFocusBusId(bus.id);
    setActiveTab('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTimetable = (bus: BusRoute) => {
    setTimetableBus(bus);
    setActiveTab('timetable');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bgImages = [
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1600',
    '/images/sltb_red_bus.jpg',
    '/images/sri_lanka_luxury_bus.jpg',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600',
  ];
  const [bgSlideIndex, setBgSlideIndex] = useState(0);

  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgSlideIndex((prev) => (prev + 1) % bgImages.length);
    }, 7000);
    return () => clearInterval(bgTimer);
  }, [bgImages.length]);

  const handleTabChange = (tab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy' | 'timetable') => {
    if (tab === 'tickets') {
      setShowTicketsModal(true);
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-slate-950 overflow-x-hidden">
      {/* Global Fixed Site Background Image Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-35 dark:opacity-40">
        <AnimatePresence mode="wait">
          <motion.img
            key={bgSlideIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            src={bgImages[bgSlideIndex]}
            alt="Sri Lanka Bus Transit Background"
            className="w-full h-full object-cover object-center filter saturate-130 brightness-105 transform-gpu transition-all"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/85" />
      </div>

      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        savedTicketsCount={savedTicketsCount}
        activeDelaysCount={3}
        onOpenAiAssistant={() => setShowAiDrawer(true)}
        onOpenJoinUs={() => setShowJoinUs(true)}
      />

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          {/* TAB 1: HOME PAGE OVERVIEW */}
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Hero Section with Interactive Search */}
              <HeroSearch
                onSearchSubmit={handleHeroSearch}
                onQuickRouteSelect={handleQuickRouteSelect}
              />

              {/* Quick Stats Grid */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-sky-500/20 text-sky-400 rounded-2xl border border-sky-500/30">
                      <Bus className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-white">150+</p>
                      <p className="text-xs text-slate-400 font-medium">Verified Express Routes</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30">
                      <Navigation className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-white">100%</p>
                      <p className="text-xs text-slate-400 font-medium">Real-Time GPS Tracked</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-white">3 Expressways</p>
                      <p className="text-xs text-slate-400 font-medium">E01 / E03 / E04 Highways</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-2xl border border-indigo-500/30">
                      <Bus className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xl sm:text-2xl font-black text-white">1,250+</p>
                      <p className="text-xs text-slate-400 font-medium">Total Buses</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sri Lankan Bus Categories Guide (SLTB Red Bus, Expressway, Intercity, Night Sleeper) */}
              <SriLankanBusTypes
                onSelectTypeFilter={(typeCategory) => {
                  setActiveTab('routes');
                }}
              />

              {/* Route-Wise Bus Schedule & Image Gallery Slider */}
              <RouteWiseBusesSlider
                onSelectBook={(bus) => handleOpenBooking(bus)}
                onSelectTrack={(bus) => handleOpenTracking(bus)}
                onSelectTimetable={(bus) => handleOpenTimetable(bus)}
              />


              {/* Popular Featured Express Schedules Section */}
              <section className="py-12 bg-slate-900 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                        Top Sri Lankan Express Schedules
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                        Featured Highway & Intercity Luxury Buses
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1">
                        Book seat reservations with instant confirmation for Southern Expressway, Kandy Road, and Northern Night Expresses.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setSearchParams({});
                        setActiveTab('routes');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
                      id="view-all-schedules-btn"
                    >
                      View All Schedules & Filters →
                    </button>
                  </div>

                  {/* Bus & Route Fleet Counts Summary Bar */}
                  <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-inner space-y-4">
                    {/* Header Row: Total Routes & Buses Counts */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                          <Route className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Total Routes Count</p>
                          <p className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                            <span>{busCounts.totalRoutes} Active Trunk Routes</span>
                            <span className="text-[10px] font-mono font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-md">Live Schedule</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                          <Bus className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Total Buses Count</p>
                          <p className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                            <span>{busCounts.totalBuses} Registered Fleet Coaches</span>
                            <span className="text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-md">Verified</span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Breakdown by Bus Service Type */}
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Buses Count Breakdown by Service Type
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
                        {/* Luxury */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-amber-500/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-amber-400 flex items-center justify-between">
                            Luxury <Sparkles className="w-3 h-3 text-amber-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.luxury} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* Semi Luxury */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-sky-500/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-sky-400 flex items-center justify-between">
                            Semi Luxury <Zap className="w-3 h-3 text-sky-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.semiLuxury} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* Normal */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-slate-700 transition-colors">
                          <span className="text-[10px] font-extrabold text-slate-300 flex items-center justify-between">
                            Normal <Bus className="w-3 h-3 text-slate-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.normal} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* SLTB Luxury */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-rose-500/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-rose-400 flex items-center justify-between">
                            SLTB Luxury <ShieldCheck className="w-3 h-3 text-rose-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.sltbLuxury} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* SLTB Semi Luxury */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-rose-400/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-rose-300 flex items-center justify-between">
                            SLTB Semi Luxury <ShieldCheck className="w-3 h-3 text-rose-300" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.sltbSemiLuxury} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* SLTB Normal */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-red-500/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-red-400 flex items-center justify-between">
                            SLTB Normal <ShieldCheck className="w-3 h-3 text-red-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.sltbNormal} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>

                        {/* Intercity AC */}
                        <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-2.5 flex flex-col justify-between hover:border-emerald-500/40 transition-colors">
                          <span className="text-[10px] font-extrabold text-emerald-400 flex items-center justify-between">
                            Intercity AC <Zap className="w-3 h-3 text-emerald-400" />
                          </span>
                          <span className="text-lg font-black text-white font-mono mt-1">
                            {busCounts.intercityAC} <span className="text-[10px] font-normal text-slate-400">buses</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Grid of Featured Routes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredRoutes.length > 0 ? (
                      featuredRoutes.map((bus) => (
                        <RouteCard
                          key={bus.id}
                          bus={bus}
                          onSelectBook={handleOpenBooking}
                          onSelectTrack={handleOpenTracking}
                          onSelectTimetable={handleOpenTimetable}
                        />
                      ))
                    ) : (
                      <div className="col-span-full text-center py-12 bg-slate-950/50 rounded-2xl border border-slate-800">
                        <p className="text-sm font-bold text-slate-400">No schedules currently available.</p>
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Scenic Sri Lankan Route Gallery & Features */}
              <section className="py-12 bg-slate-950 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                      Why Travel with LankaExpress
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Built for Modern Sri Lankan Passengers
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Experience comfortable, punctual bus travel across Sri Lanka&apos;s cities, mountain passes, and expressways.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl hover:border-sky-500/40 transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold text-white">100% Verified NTC Operators</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        All luxury coaches and SLTB red buses are registered with National Transport Commission safety and fare regulations.
                      </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl hover:border-amber-500/40 transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                        <AlertTriangle className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold text-white">Instant SMS Delay Warnings</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Receive real-time alerts for highway lane closures, weather updates, or roadwork near Kadugannawa and A9 roads.
                      </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl hover:border-emerald-500/40 transition-colors">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                        <Ticket className="w-6 h-6" />
                      </div>
                      <h3 className="text-base font-bold text-white">Interactive 2x2 Seat Layouts</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Select your preferred seat numbers, window positions, or aisle preferences with instant digital QR pass generation.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Play Store App Download & Join Us Banner */}
              <PlayStoreBanner onOpenJoinUs={() => setShowJoinUs(true)} />
            </motion.div>
          )}

          {/* TAB 2: ALL ROUTES PAGE */}
          {activeTab === 'routes' && (
            <motion.div
              key="routes-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <AllRoutesView
                initialSearchQuery={searchParams}
                onSelectBookBus={handleOpenBooking}
                onSelectTrackBus={handleOpenTracking}
                onSelectTimetableBus={handleOpenTimetable}
              />
            </motion.div>
          )}

          {/* TAB: ROUTE FULL TIMETABLE & MAP VIEW */}
          {activeTab === 'timetable' && timetableBus && (
            <motion.div
              key="timetable-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <RouteTimetableMapView
                bus={timetableBus}
                onBack={() => {
                  setTimetableBus(null);
                  setActiveTab('routes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectBookBus={handleOpenBooking}
                onSelectTrackBus={handleOpenTracking}
              />
            </motion.div>
          )}

          {/* TAB 3: GPS LIVE TRACKING PAGE */}
          {activeTab === 'tracking' && (
            <motion.div
              key="tracking-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <TrackingDashboard
                initialBusId={trackingFocusBusId}
                onBookBus={handleOpenBooking}
              />
            </motion.div>
          )}

          {/* TAB 4: DELAY & CANCELLATION ALERTS PAGE */}
          {activeTab === 'delays' && (
            <motion.div
              key="delays-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <DelaysView
                onNavToTracking={() => setActiveTab('tracking')}
                onNavToRoutes={() => setActiveTab('routes')}
              />
            </motion.div>
          )}

          {/* TAB 5: BUS OPERATORS DIRECTORY */}
          {activeTab === 'operators' && (
            <motion.div
              key="operators-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <OperatorsView
                onSelectBookBus={handleOpenBooking}
                onFilterOperatorRoutes={(operatorName) => {
                  setSearchParams({ category: operatorName });
                  setActiveTab('routes');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </motion.div>
          )}

          {/* TAB 5: BUS FARES DIRECTORY & CALCULATOR */}
          {activeTab === 'fares' && (
            <motion.div
              key="fares-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <FaresView onSelectBookBus={handleOpenBooking} />
            </motion.div>
          )}

          {/* TAB 6: ABOUT LANKAEXPRESS PAGE */}
          {activeTab === 'about' && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <AboutView onNavTab={handleTabChange} />
            </motion.div>
          )}

          {/* TAB 7: CONTACT US & SUPPORT PAGE */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContactView onOpenAiAssistant={() => setShowAiDrawer(true)} />
            </motion.div>
          )}

          {/* TAB 8: PRIVACY POLICY PAGE */}
          {activeTab === 'privacy' && (
            <motion.div
              key="privacy-tab"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <PrivacyView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <Footer
        onNavTab={handleTabChange}
        onOpenJoinUs={() => setShowJoinUs(true)}
      />

      {/* MODAL 1: BOOKING & SEAT PICKER */}
      <AnimatePresence>
        {bookingBus && (
          <BookingModal
            bus={bookingBus}
            onClose={() => setBookingBus(null)}
            onBookingSuccess={(ticket) => {
              const saved = getSavedTickets();
              setSavedTicketsCount(saved.length);
            }}
          />
        )}
      </AnimatePresence>

      {/* MODAL 2: MY TICKETS */}
      <AnimatePresence>
        {showTicketsModal && (
          <MyTicketsModal
            onClose={() => setShowTicketsModal(false)}
            onTrackBus={(routeNum) => {
              setShowTicketsModal(false);
              const bus = SAMPLE_BUS_ROUTES.find((b) => b.routeNumber.includes(routeNum));
              if (bus) {
                handleOpenTracking(bus);
              } else {
                setActiveTab('tracking');
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* MODAL 7: JOIN US / PARTNER REGISTRATION */}
      <AnimatePresence>
        {showJoinUs && (
          <JoinUsModal onClose={() => setShowJoinUs(false)} />
        )}
      </AnimatePresence>

      {/* DRAWER: LANKA TRANSIT AI ASSISTANT */}
      <AiAssistantDrawer
        isOpen={showAiDrawer}
        onClose={() => setShowAiDrawer(false)}
      />
    </div>
  );
}
