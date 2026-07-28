'use client';

import React from 'react';
import { X, Bus, ShieldCheck, Award, Users, MapPin, CheckCircle2, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutUsModalProps {
  onClose: () => void;
}

export default function AboutUsModal({ onClose }: AboutUsModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto my-8 text-white shadow-2xl relative space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-sky-500/20 text-sky-400 rounded-2xl border border-sky-500/30">
              <Bus className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                LankaExpress Portal
              </span>
              <h2 className="text-xl font-black text-white">About LankaExpress</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p>
            <strong>LankaExpress</strong> is Sri Lanka&apos;s leading digital passenger bus transit platform, bridging public Sri Lanka Transport Board (SLTB) depots with National Transport Commission (NTC) registered private expressway luxury coaches.
          </p>

          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-xl font-black text-sky-400">120+</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Active Routes</p>
            </div>
            <div>
              <p className="text-xl font-black text-emerald-400">5,000+</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Daily Passengers</p>
            </div>
            <div>
              <p className="text-xl font-black text-amber-400">100%</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">NTC Registered</p>
            </div>
            <div>
              <p className="text-xl font-black text-indigo-400">24/7</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Live GPS Radar</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Our Mission & Values
            </h3>
            <p>
              We aim to make commuting across Sri Lanka predictable, safe, and stress-free. Whether taking 1-hour Southern Expressway buses from Makumbura Multimodal Center or overnight luxury sleeper coaches to Jaffna, travelers can check real-time departure timetables, track GPS positions, and reserve seats in advance.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <h4 className="font-bold text-white">Key Features:</h4>
            <ul className="space-y-1.5 text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NTC-regulated fares with transparent pricing and seat numbers</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live GPS location monitoring on interactive Google maps</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Instant highway delay warnings and route advisory notifications</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Digital QR E-Tickets downloadable directly to your phone wallet</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer close */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
