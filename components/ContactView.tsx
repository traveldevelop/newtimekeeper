'use client';

import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Building2,
  MessageSquare,
  Sparkles,
  ExternalLink
} from 'lucide-react';

interface ContactViewProps {
  onOpenAiAssistant?: () => void;
}

export default function ContactView({ onOpenAiAssistant }: ContactViewProps) {
  // Form submission state
  const [formData, setFormData] = useState({
    fullName: '',
    emailOrPhone: '',
    ticketRef: '',
    category: 'booking_inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // FAQ Accordion open index
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const faqs = [
    {
      q: 'How do I present my e-ticket to the conductor?',
      a: 'After booking, your ticket is saved in your digital ticket wallet. Simply show the QR code on your phone screen to the bus conductor or terminal officer at the boarding gate. They will scan it with their handheld terminal.'
    },
    {
      q: 'What should I do if my bus is delayed or cancelled?',
      a: 'Check our live GPS Tracking Radar on the LankaExpress app for real-time location. If a delay exceeds 30 minutes, you will receive an SMS alert and can request a full refund or rebook on the next available departure at no additional charge.'
    },
    {
      q: 'Are NTC ticket fares fixed across all operators?',
      a: 'Yes! All fares on LankaExpress strictly follow National Transport Commission (NTC) official fare tables. Conductors are legally prohibited from charging extra for standard luggage or peak hours.'
    },
    {
      q: 'Can I book seats for Southern Expressway buses in advance?',
      a: 'Yes, reservations are open up to 30 days in advance for Southern Expressway (Makumbura to Galle/Matara/Hambantota) and Central Expressway luxury coaches.'
    },
    {
      q: 'How can I report an incident or overcharging?',
      a: 'You can report overcharging or misconduct directly through our Passenger Support Form on this page, or call the NTC National Hotline at 1955.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/15 px-3.5 py-1.5 rounded-xl border border-sky-500/30 inline-flex items-center gap-1.5">
            <PhoneCall className="w-4 h-4" /> 24/7 Passenger Helpdesk & Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Contact LankaExpress Customer Care
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Need help with a bus reservation, ticket refund, route schedule query, or conductor assistance? Our dedicated support team is available around the clock.
          </p>
        </div>

        {/* Emergency Hotlines Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30 shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400">Expressway Helpline</p>
              <p className="text-lg font-black text-white">1969 <span className="text-xs font-normal text-slate-400">(Toll-Free)</span></p>
              <p className="text-[11px] text-slate-400">Southern & Central Highways</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
            <div className="p-3 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400">NTC Hotline</p>
              <p className="text-lg font-black text-white">1955</p>
              <p className="text-[11px] text-slate-400">Fare Complaints & Overcharging</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 flex items-center gap-4 shadow-xl">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400">SLTB Main Office</p>
              <p className="text-lg font-black text-white">+94 11 258 1120</p>
              <p className="text-[11px] text-slate-400">Pettah Central Bus Stand</p>
            </div>
          </div>
        </div>

        {/* Main Grid: Form + Terminal Offices Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-sky-400" /> Send Passenger Inquiry
              </h2>
              <p className="text-xs text-slate-400">Fill out this form for instant ticket support or feedback</p>
            </div>

            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-8 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-extrabold text-white">Message Received!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.fullName}</strong>. Our passenger support officer will reply to your inquiry via email or SMS within 30 minutes.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', emailOrPhone: '', ticketRef: '', category: 'booking_inquiry', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kasun Perera"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Mobile Phone or Email *</label>
                    <input
                      type="text"
                      required
                      placeholder="0771234567 or email@domain.com"
                      value={formData.emailOrPhone}
                      onChange={(e) => setFormData({ ...formData, emailOrPhone: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Inquiry Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-sky-500 font-medium"
                    >
                      <option value="booking_inquiry">Seat Booking & QR Tickets</option>
                      <option value="delay_cancellation">Bus Delay / Cancellation</option>
                      <option value="fare_complaint">Fare Stage Complaint (NTC)</option>
                      <option value="lost_item">Lost Property on Bus</option>
                      <option value="partner_operator">Bus Operator / Partner Query</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">Ticket Reference (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. LNK-94821"
                      value={formData.ticketRef}
                      onChange={(e) => setFormData({ ...formData, ticketRef: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1.5">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your query, bus route details, departure time..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-sky-950/50 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Sending Inquiry...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> Send Inquiry to Helpdesk
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Terminal Support Hubs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-400" /> Physical Terminal Helpdesk Counters
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <p className="font-extrabold text-white text-sm">Makumbura MMC (Kottawa)</p>
                  <p className="text-slate-400">Ground Floor, Counter #04, Highway Interchange</p>
                  <p className="text-sky-400 font-bold">Hours: 24/7 Daily</p>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <p className="font-extrabold text-white text-sm">Bastian Mawatha (Colombo Fort)</p>
                  <p className="text-slate-400">Private Bus Terminal Passenger Lounge</p>
                  <p className="text-sky-400 font-bold">Hours: 05:00 AM – 11:30 PM</p>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <p className="font-extrabold text-white text-sm">Kandy Goods Shed Bus Station</p>
                  <p className="text-slate-400">Central Stand Platform 2</p>
                  <p className="text-sky-400 font-bold">Hours: 05:30 AM – 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* AI Assistant Banner */}
            {onOpenAiAssistant && (
              <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-800/60 rounded-3xl p-6 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Sparkles className="w-4 h-4" /> AI Transit Assistant Available
                </div>
                <h4 className="text-base font-black text-white">Ask LankaExpress AI for Instant Route Advice</h4>
                <p className="text-xs text-slate-300">
                  Get instant answers regarding bus stopover timing, Expressway schedules, and seat availability.
                </p>
                <button
                  onClick={onOpenAiAssistant}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors"
                >
                  Open AI Chat Assistant
                </button>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-sky-400" />
            <h2 className="text-xl font-black text-white">Frequently Asked Passenger Questions</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-4 flex items-center justify-between text-xs sm:text-sm font-bold text-white hover:text-sky-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-sky-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-900">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
