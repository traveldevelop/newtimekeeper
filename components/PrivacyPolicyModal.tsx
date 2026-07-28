'use client';

import React from 'react';
import { X, ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface PrivacyPolicyModalProps {
  onClose: () => void;
}

export default function PrivacyPolicyModal({ onClose }: PrivacyPolicyModalProps) {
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
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                Data Protection & Security
              </span>
              <h2 className="text-xl font-black text-white">Privacy Policy</h2>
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
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <p className="text-slate-400 text-xs">
            Last Updated: July 2026 • Compliant with Sri Lanka Personal Data Protection Act (PDPA No. 9 of 2022).
          </p>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" /> 1. Information We Collect
            </h3>
            <p>
              When booking bus seats or saving tickets on LankaExpress, we collect basic contact information (Passenger Name, Mobile Number, Email Address, and NIC/Passport Number for SLTB e-ticketing compliance).
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-sky-400" /> 2. How Your Data Is Used
            </h3>
            <ul className="space-y-1.5 pl-4 list-disc text-slate-300">
              <li>Generating digital QR code e-tickets for conductor scanning at bus terminals.</li>
              <li>Sending SMS delay advisories and departure reminders for Expressway routes.</li>
              <li>Enabling live GPS radar to calculate accurate arrival times at your origin stop.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> 3. Data Confidentiality & Payment Security
            </h3>
            <p>
              We do NOT sell or share passenger data with third-party advertisers. All payment transactions (Visa, MasterCard, eZ Cash, LankaQR) are encrypted via bank-grade SSL protocols directly with authorized Sri Lankan payment gateways.
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800">
            <h3 className="text-sm font-bold text-white">4. Local Device Storage</h3>
            <p>
              LankaExpress uses browser local storage strictly to keep your booked ticket history offline so you can display your QR passes without needing an active internet connection at bus stands.
            </p>
          </div>
        </div>

        {/* Footer close */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
          >
            I Understand & Accept
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
