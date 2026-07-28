'use client';

import React from 'react';
import {
  ShieldCheck,
  Lock,
  Eye,
  Database,
  FileText,
  UserCheck,
  CheckCircle2,
  Server,
  Smartphone,
  Info
} from 'lucide-react';

export default function PrivacyView() {
  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/15 px-3.5 py-1.5 rounded-xl border border-emerald-500/30 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> PDPA Compliant Privacy Notice (2026)
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Privacy Policy & Data Security
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            LankaExpress is committed to protecting your personal information and transaction privacy in strict accordance with the Sri Lanka Personal Data Protection Act (PDPA No. 9 of 2022).
          </p>
        </div>

        {/* Security Highlights Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">256-Bit SSL Encryption</h3>
            <p className="text-xs text-slate-400">All payment details and seat booking transactions are fully encrypted in transit.</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Local Device Storage</h3>
            <p className="text-xs text-slate-400">Digital QR tickets reside locally in your browser storage for instant offline validation.</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Zero Third-Party Data Selling</h3>
            <p className="text-xs text-slate-400">Your phone number and booking history are never shared or sold to advertising networks.</p>
          </div>
        </div>

        {/* Policy Body Documentation */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
          
          {/* Section 1 */}
          <div className="space-y-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Database className="w-5 h-5 text-sky-400" /> 1. Information We Collect
            </h2>
            <p>
              When you use LankaExpress to search bus schedules, reserve seats, or purchase electronic transit tickets, we collect limited necessary information:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li><strong className="text-white">Passenger Identity:</strong> Full Name, Mobile Phone Number, and Email address for e-ticket delivery and SMS journey alerts.</li>
              <li><strong className="text-white">Reservation Details:</strong> Departure city, destination, selected bus operator, seat numbers, travel date, and fare amount paid.</li>
              <li><strong className="text-white">Telemetry & Location:</strong> Optional device GPS coordinates used strictly when searching for nearby bus stops or viewing live bus radar.</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <FileText className="w-5 h-5 text-emerald-400" /> 2. Purpose of Data Processing
            </h2>
            <p>Your personal data is processed solely for the following legitimate transit services:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li>Issuing verifiable electronic QR ticket passes.</li>
              <li>Transmitting conductor passenger manifests to NTC registered bus operators.</li>
              <li>Sending automated SMS alerts regarding bus delays, terminal gate changes, or cancellations.</li>
              <li>Processing ticket refunds in accordance with National Transport Commission regulations.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Server className="w-5 h-5 text-amber-400" /> 3. Data Storage & Local Persistence
            </h2>
            <p>
              LankaExpress implements a privacy-first local wallet architecture. E-ticket passes and active booking records are saved locally in your web browser&apos;s encrypted Local Storage (`localStorage`). You retain full control to clear your ticket wallet at any time via your browser settings.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <UserCheck className="w-5 h-5 text-indigo-400" /> 4. Your Rights Under Sri Lanka PDPA
            </h2>
            <p>Under Act No. 9 of 2022, you hold the following rights regarding your personal data:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 pl-2">
              <li><strong className="text-white">Right of Access:</strong> Request a copy of all reservation records held under your phone number.</li>
              <li><strong className="text-white">Right to Erasure:</strong> Request the deletion of your passenger profile and transaction history.</li>
              <li><strong className="text-white">Right to Rectification:</strong> Request corrections to incorrect contact details on active e-tickets.</li>
            </ul>
          </div>

          {/* Contact Officer Info */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-400" /> Data Protection Officer Contact
            </h3>
            <p className="text-xs text-slate-400">
              For any privacy inquiries or PDPA requests, contact our legal and compliance officer:
            </p>
            <p className="text-xs font-mono text-emerald-400">Email: privacy@lankaexpress.lk | Phone: +94 11 258 1120</p>
            <p className="text-[11px] text-slate-500">LankaExpress Transit Technologies PLC, Bastian Mawatha MMC, Colombo 01, Sri Lanka.</p>
          </div>

        </div>
      </div>
    </div>
  );
}
