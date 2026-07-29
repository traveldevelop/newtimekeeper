'use client';

import React from 'react';
import { Bus, ShieldCheck, Award, Users, MapPin, CheckCircle2, Heart, ArrowRight, Zap, Ticket, Clock, Building2 } from 'lucide-react';

interface AboutViewProps {
  onNavTab: (tab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy') => void;
}

export default function AboutView({ onNavTab }: AboutViewProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/15 px-3.5 py-1.5 rounded-xl border border-sky-500/30 inline-flex items-center gap-1.5">
              <Bus className="w-4 h-4" /> About LankaExpress Portal
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Modernizing Public & Highway Bus Transit Across Sri Lanka
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              LankaExpress is Sri Lanka&apos;s leading digital passenger bus transit platform. We connect government Sri Lanka Transport Board (SLTB) depots with National Transport Commission (NTC) registered private expressway luxury coaches into a unified, real-time schedule and e-ticketing network.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavTab('routes')}
                className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-950/50 transition-all flex items-center gap-2"
              >
                <span>Browse Schedules</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavTab('contact')}
                className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all"
              >
                Contact Passenger Support
              </button>
            </div>
          </div>
        </div>

        {/* Impact Key Stats Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-1 shadow-xl">
            <p className="text-3xl sm:text-4xl font-black text-sky-400">120+</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Express Routes</p>
            <p className="text-[11px] text-slate-500">Southern & Central Highways</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-1 shadow-xl">
            <p className="text-3xl sm:text-4xl font-black text-emerald-400">5,000+</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Daily Passengers</p>
            <p className="text-[11px] text-slate-500">Digital Seat Reservations</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-1 shadow-xl">
            <p className="text-3xl sm:text-4xl font-black text-amber-400">100%</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">NTC Compliance</p>
            <p className="text-[11px] text-slate-500">Regulated Stage Fares</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-1 shadow-xl">
            <p className="text-3xl sm:text-4xl font-black text-indigo-400">24/7</p>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">GPS Live Radar</p>
            <p className="text-[11px] text-slate-500">Real-time Telemetry</p>
          </div>
        </div>

        {/* Our Core Pillars Section */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white">Why Sri Lankan Passengers Rely on LankaExpress</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Built specifically for daily commuters, long-distance travelers, and tourists exploring the island.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Expressway Transit Optimization</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Seamless booking for 1-hour Southern Expressway buses from Makumbura Multimodal Center (Kottawa) to Galle, Matara, Hambantota, and Central Expressway coaches to Kandy.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Ticket className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Offline QR Wallet Tickets</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Generates verifiable digital QR code passes stored directly on your phone. Conductor terminal scanners verify your seat instantly without needing printed paper.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Fair Regulated Pricing</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Strict adherence to National Transport Commission (NTC) fare stage tables. Transparency guarantees you pay the official government rate with no hidden surcharges.
              </p>
            </div>
          </div>
        </div>

        {/* Multimodal Hubs Overview */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-sky-400" /> Integrated Multimodal Bus Terminals
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <p className="font-extrabold text-white text-sm">Makumbura MMC</p>
              <p className="text-slate-400">Kottawa Multimodal Terminal</p>
              <p className="text-[11px] text-emerald-400 font-bold">Southern & Central Highway Lines</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <p className="font-extrabold text-white text-sm">Bastian Mawatha</p>
              <p className="text-slate-400">Colombo Fort Central Station</p>
              <p className="text-[11px] text-emerald-400 font-bold">Intercity Trunk & Night Sleepers</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <p className="font-extrabold text-white text-sm">Goods Shed Terminal</p>
              <p className="text-slate-400">Kandy City Station</p>
              <p className="text-[11px] text-emerald-400 font-bold">Hill Country & Northern Express</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <p className="font-extrabold text-white text-sm">Galle Fort MMC</p>
              <p className="text-slate-400">Southern Terminal Hub</p>
              <p className="text-[11px] text-emerald-400 font-bold">Coastal & Expressway Lines</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-gradient-to-r from-sky-950 via-slate-900 to-slate-950 border border-sky-800/60 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-black text-white">Ready to plan your journey across Sri Lanka?</h3>
            <p className="text-xs text-slate-300">Check official NTC fares or reserve 2x2 luxury seats in real-time.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavTab('fares')}
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all"
            >
              View Bus Fares
            </button>
            <button
              onClick={() => onNavTab('routes')}
              className="px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase tracking-wider transition-all"
            >
              Search Schedules
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
