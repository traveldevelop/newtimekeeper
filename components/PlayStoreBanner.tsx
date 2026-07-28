'use client';

import React, { useState } from 'react';
import { Smartphone, Download, Star, CheckCircle, ArrowRight, QrCode, Shield, Zap, Sparkles, UserPlus } from 'lucide-react';

interface PlayStoreBannerProps {
  onOpenJoinUs: () => void;
}

export default function PlayStoreBanner({ onOpenJoinUs }: PlayStoreBannerProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleSimulateDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1500);
  };

  return (
    <section className="py-12 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Play Store App Download Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 hover:border-sky-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text & Badges */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/15 px-3 py-1 rounded-xl border border-emerald-500/30 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-emerald-400" /> Official Android App
              </span>
              <span className="text-xs font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 4.9 Rating (12.5k Reviews)
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Get LankaExpress Mobile App on Google Play
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Track live bus GPS positions on interactive maps, store offline QR e-tickets, receive instant SMS highway delay alerts, and reserve 2x2 seats on the go across Sri Lanka.
            </p>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs font-semibold text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Live GPS Bus Radar & Speed Tracker</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Offline Wallet QR Pass Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Expressway Emergency Push Alerts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Direct Driver & Depot Hotline Dialing</span>
              </div>
            </div>

            {/* PlayStore Download Buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={handleSimulateDownload}
                disabled={downloading}
                className="bg-black hover:bg-slate-900 border border-slate-700 hover:border-emerald-500 text-white rounded-2xl px-5 py-3 flex items-center gap-3 transition-all shadow-xl hover:scale-[1.02] active:scale-95 group"
                id="play-store-download-btn"
              >
                {/* Official Google Play Icon Visual */}
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                    <path d="M3.6 1.8A1.8 1.8 0 0 0 3 3.1v17.8c0 .5.2 1 .6 1.3l9.8-9.8L3.6 1.8z" fill="#00E676" />
                    <path d="M16.8 9L13.4 12.4l3.4 3.4 3.9-2.2c1.1-.6 1.1-1.8 0-2.4L16.8 9z" fill="#FFC107" />
                    <path d="M3.6 1.8l9.8 9.8 3.4-3.4L5.6 1c-.8-.5-1.5-.2-2 .8z" fill="#00B0FF" />
                    <path d="M3.6 22.2l13.2-7.2-3.4-3.4-9.8 9.8c.5 1 1.2 1.3 2 .8z" fill="#FF3D00" />
                  </svg>
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {downloading ? 'Downloading APK...' : downloadSuccess ? 'App Installed!' : 'GET IT ON'}
                  </p>
                  <p className="text-base font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                    Google Play
                  </p>
                </div>
              </button>

              {/* QR Code Quick Scan Preview */}
              <div className="hidden sm:flex items-center gap-3 bg-slate-950/80 p-2.5 rounded-2xl border border-slate-800">
                <div className="bg-white p-1.5 rounded-xl text-slate-950">
                  <QrCode className="w-10 h-10" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Scan QR Code</p>
                  <p className="text-[11px] text-slate-400">Direct PlayStore link</p>
                </div>
              </div>
            </div>

            {downloadSuccess && (
              <p className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 pt-1 animate-pulse">
                <CheckCircle className="w-4 h-4" /> LankaExpress Android App downloaded successfully! Check your notifications.
              </p>
            )}
          </div>

          {/* Right Mobile App Mockup Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 bg-slate-950 border-4 border-slate-800 rounded-[2.5rem] p-3 shadow-2xl overflow-hidden transform hover:rotate-1 transition-transform">
              {/* Phone Camera Notch */}
              <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-3" />

              {/* Phone Screen UI */}
              <div className="bg-slate-900 rounded-2xl p-4 space-y-3 border border-slate-800/80">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-sky-500 text-slate-950 flex items-center justify-center font-black text-xs">
                      LE
                    </div>
                    <span className="text-xs font-bold text-white">LankaExpress</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                    GPS LIVE
                  </span>
                </div>

                <div className="bg-slate-950 rounded-xl p-3 space-y-1.5 border border-slate-800">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>Route EX 1-01</span>
                    <span className="text-amber-300 font-bold">120 km/h</span>
                  </div>
                  <p className="text-xs font-bold text-white">Makumbura ↔ Galle Expressway</p>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-3/4 rounded-full" />
                  </div>
                  <p className="text-[9px] text-emerald-400 font-bold">Next Stop: Galle Fort MMC (12 mins)</p>
                </div>

                <div className="bg-sky-600/20 border border-sky-500/30 rounded-xl p-2.5 text-center space-y-1">
                  <p className="text-[11px] font-black text-sky-300">Fast 1-Tap Seat Reservation</p>
                  <p className="text-[10px] text-slate-300">Integrated with NTC E-Ticketing</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Join Us / Partner Banner */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-xl">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                Partner Network
              </span>
              <span className="text-xs font-bold text-slate-400">• For Operators & Permit Holders</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Are you a Bus Operator or Highway Permit Owner?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Join LankaExpress to list your Expressway, Intercity, or Provincial bus schedules, manage online seat bookings, and offer live GPS tracking to thousands of daily passengers.
            </p>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <button
              onClick={onOpenJoinUs}
              className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-amber-950/50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              id="home-join-us-btn"
            >
              <UserPlus className="w-4 h-4" />
              <span>Join Us As Operator</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
