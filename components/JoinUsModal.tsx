'use client';

import React, { useState } from 'react';
import { X, UserPlus, CheckCircle2, Building2, Bus, ShieldCheck, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface JoinUsModalProps {
  onClose: () => void;
}

export default function JoinUsModal({ onClose }: JoinUsModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    operatorName: '',
    contactPerson: '',
    phone: '',
    email: '',
    routePermitNo: '',
    busCategory: 'expressway',
    fleetCount: '1-5',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
        className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[88vh] overflow-y-auto my-8 text-white shadow-2xl relative space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Partner Registration
              </span>
              <h2 className="text-xl font-black text-white">Join LankaExpress Network</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info box */}
        <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-300">
          <p className="font-bold text-amber-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            NTC Licensed Bus Operators & Private Permit Holders
          </p>
          <p>
            Digitize your passenger bookings, offer live GPS radar tracking on LankaExpress, and increase seat occupancy on Expressway, Intercity, and Night Sleeper routes.
          </p>
        </div>

        {submitted ? (
          <div className="bg-emerald-950/80 border border-emerald-800 rounded-2xl p-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Application Received!</h3>
            <p className="text-xs text-emerald-300">
              Thank you, <strong>{formData.contactPerson}</strong>. Our NTC operator verification desk will inspect your permit <strong>{formData.routePermitNo || 'credentials'}</strong> and contact you at {formData.phone} within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Company / Operator Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ruhunu Highway Express"
                  value={formData.operatorName}
                  onChange={(e) => setFormData({ ...formData, operatorName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Contact Person Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priyantha Silva"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Mobile Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+94 77 987 6543"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">NTC Route Permit Number</label>
                <input
                  type="text"
                  placeholder="e.g. NTC-EX-01-998"
                  value={formData.routePermitNo}
                  onChange={(e) => setFormData({ ...formData, routePermitNo: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Bus Fleet Category</label>
                <select
                  value={formData.busCategory}
                  onChange={(e) => setFormData({ ...formData, busCategory: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="expressway">Southern Expressway Luxury Coach</option>
                  <option value="intercity">Intercity AC Bus (Kandy / Jaffna / Badulla)</option>
                  <option value="sltb">SLTB Public Bus Depot</option>
                  <option value="night">Night Sleeper Luxury Bus</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Fleet Count</label>
                <select
                  value={formData.fleetCount}
                  onChange={(e) => setFormData({ ...formData, fleetCount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="1-5">1 - 5 Buses</option>
                  <option value="6-15">6 - 15 Buses</option>
                  <option value="16-50">16 - 50 Buses</option>
                  <option value="50+">50+ Buses</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Additional Fleet / Route Notes</label>
              <textarea
                rows={2}
                placeholder="Mention bus models (Volvo, Yutong, Ashok Leyland) or specific routes operated..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-950/50 transition-all"
            >
              <Send className="w-4 h-4" /> Submit Operator Application
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
