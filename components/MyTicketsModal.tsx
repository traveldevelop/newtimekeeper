'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Ticket,
  Bus,
  Calendar,
  Clock,
  MapPin,
  QrCode,
  CheckCircle2,
  AlertOctagon,
  Download,
  Navigation,
  Trash2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TicketBooking } from '@/lib/busData';
import { getSavedTickets, cancelTicketInStore } from '@/lib/ticketStore';

interface MyTicketsModalProps {
  onClose: () => void;
  onTrackBus: (routeNumber: string) => void;
}

export default function MyTicketsModal({ onClose, onTrackBus }: MyTicketsModalProps) {
  const [tickets, setTickets] = useState<TicketBooking[]>(() => getSavedTickets());

  const handleCancel = (bookingId: string) => {
    if (confirm('Are you sure you want to cancel this bus ticket booking?')) {
      const updated = cancelTicketInStore(bookingId);
      setTickets(updated);
    }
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
        className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] overflow-y-auto my-8 text-white shadow-2xl relative space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Ticket className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-extrabold text-white">My Booked Bus Tickets & E-Passes</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            id="close-my-tickets-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {tickets.length > 0 ? (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <div
                key={ticket.bookingId}
                className={`p-5 rounded-2xl border transition-all ${
                  ticket.status === 'CANCELLED'
                    ? 'bg-slate-950/60 border-slate-800 opacity-60'
                    : 'bg-slate-800/90 border-slate-700 hover:border-sky-500/50 shadow-xl'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black bg-sky-500 text-slate-950 px-2.5 py-0.5 rounded font-mono">
                      {ticket.routeNumber}
                    </span>
                    <span className="font-bold text-sm text-white">{ticket.routeName}</span>
                  </div>

                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                      ticket.status === 'CONFIRMED'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {ticket.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-3">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Booking Ref</p>
                    <p className="font-mono font-bold text-sky-300">{ticket.bookingId}</p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Passenger</p>
                    <p className="font-bold text-white">{ticket.passengerName}</p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Travel Date</p>
                    <p className="font-bold text-emerald-300">{ticket.travelDate}</p>
                  </div>

                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Seat(s)</p>
                    <p className="font-black text-amber-300">#{ticket.seats.join(', #')}</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700 text-xs space-y-1 mb-3">
                  <p className="text-slate-300">
                    <span className="text-slate-500">Route:</span> {ticket.fromCity} ({ticket.fromTerminal}) → {ticket.toCity} ({ticket.toTerminal})
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-500">Bus:</span> {ticket.operator} ({ticket.busNumber}) • Departure: {ticket.departureTime}
                  </p>
                  <p className="text-slate-400 text-[11px]">
                    <span className="text-slate-500">Fare Paid:</span> LKR {ticket.totalAmountLKR.toLocaleString()} ({ticket.paymentMethod})
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-700/60">
                  <button
                    onClick={() => onTrackBus(ticket.routeNumber)}
                    className="px-3 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 text-sky-300 border border-sky-700/60 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-sky-400" /> Track Bus Live
                  </button>

                  {ticket.status === 'CONFIRMED' && (
                    <button
                      onClick={() => handleCancel(ticket.bookingId)}
                      className="px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Cancel Ticket
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center space-y-3">
            <Ticket className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Booked Tickets Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              You haven&apos;t booked any bus seats yet. Search our available routes and book your Sri Lankan express bus pass today!
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
