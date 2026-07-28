'use client';

import React, { useState } from 'react';
import {
  X,
  Ticket,
  User,
  Phone,
  Mail,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  QrCode,
  Bus,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Download,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { BusRoute, TicketBooking } from '@/lib/busData';
import { saveTicket } from '@/lib/ticketStore';

interface BookingModalProps {
  bus: BusRoute;
  onClose: () => void;
  onBookingSuccess: (ticket: TicketBooking) => void;
}

export default function BookingModal({ bus, onClose, onBookingSuccess }: BookingModalProps) {
  const [step, setStep] = useState<'seats' | 'passenger' | 'payment' | 'confirmation'>('seats');
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [travelDate, setTravelDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  // Passenger details state
  const [passengerName, setPassengerName] = useState('');
  const [nicOrPassport, setNicOrPassport] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [extraLuggage, setExtraLuggage] = useState(false);

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'ezcash' | 'frimi' | 'bank'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [mobileWalletNo, setMobileWalletNo] = useState('');

  // Confirmed ticket storage
  const [confirmedTicket, setConfirmedTicket] = useState<TicketBooking | null>(null);

  const isSeatOccupied = (seatNo: number) => bus.bookedSeatNumbers.includes(seatNo);

  const toggleSeat = (seatNo: number) => {
    if (isSeatOccupied(seatNo)) return;
    if (selectedSeats.includes(seatNo)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNo));
    } else {
      if (selectedSeats.length >= 6) {
        alert('You can select a maximum of 6 seats per booking transaction.');
        return;
      }
      setSelectedSeats([...selectedSeats, seatNo].sort((a, b) => a - b));
    }
  };

  const baseFareTotal = selectedSeats.length * bus.priceLKR;
  const insuranceFee = includeInsurance ? selectedSeats.length * 150 : 0;
  const luggageFee = extraLuggage ? 300 : 0;
  const grandTotalLKR = baseFareTotal + insuranceFee + luggageFee;

  const handleProceedToPassenger = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat to proceed.');
      return;
    }
    setStep('passenger');
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passengerName.trim() || !nicOrPassport.trim() || !phone.trim() || !email.trim()) {
      alert('Please complete all passenger contact details.');
      return;
    }
    setStep('payment');
  };

  const handleCompletePayment = () => {
    // Generate Booking ID
    const bookingId = `SLB-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const newTicket: TicketBooking = {
      bookingId,
      passengerName,
      nicOrPassport,
      phone,
      email,
      routeId: bus.id,
      routeNumber: bus.routeNumber,
      routeName: bus.title,
      fromCity: bus.fromCity,
      toCity: bus.toCity,
      fromTerminal: bus.fromTerminal,
      toTerminal: bus.toTerminal,
      travelDate,
      departureTime: bus.departureTime,
      arrivalTime: bus.arrivalTime,
      busNumber: bus.busNumber,
      busModel: bus.busModel,
      operator: bus.operator,
      seats: selectedSeats,
      totalAmountLKR: grandTotalLKR,
      paymentMethod:
        paymentMethod === 'card'
          ? 'Credit/Debit Card'
          : paymentMethod === 'ezcash'
          ? 'eZ Cash / M-Cash'
          : paymentMethod === 'frimi'
          ? 'FriMi Mobile Wallet'
          : 'Internet Banking',
      status: 'CONFIRMED',
      qrCodeData: `https://lankaexpress.lk/verify/${bookingId}`,
      bookedAt: new Date().toLocaleString(),
    };

    saveTicket(newTicket);
    setConfirmedTicket(newTicket);
    setStep('confirmation');

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // ignore
    }

    onBookingSuccess(newTicket);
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
        className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-2xl w-full my-8 text-white shadow-2xl relative"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-sky-400 bg-sky-500/20 px-2 py-0.5 rounded border border-sky-500/30">
                {bus.routeNumber} • {bus.operator}
              </span>
              <h2 className="text-lg font-extrabold text-white">{bus.title}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            id="close-booking-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Indicator Bar */}
        <div className="grid grid-cols-4 gap-2 mb-6 text-center text-xs font-bold">
          <div
            className={`py-2 rounded-lg border ${
              step === 'seats'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                : 'bg-slate-800/80 text-slate-400 border-slate-700'
            }`}
          >
            1. Select Seats
          </div>
          <div
            className={`py-2 rounded-lg border ${
              step === 'passenger'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                : 'bg-slate-800/80 text-slate-400 border-slate-700'
            }`}
          >
            2. Details
          </div>
          <div
            className={`py-2 rounded-lg border ${
              step === 'payment'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                : 'bg-slate-800/80 text-slate-400 border-slate-700'
            }`}
          >
            3. Payment
          </div>
          <div
            className={`py-2 rounded-lg border ${
              step === 'confirmation'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                : 'bg-slate-800/80 text-slate-400 border-slate-700'
            }`}
          >
            4. E-Ticket
          </div>
        </div>

        {/* STEP 1: SEAT MAP PICKER */}
        {step === 'seats' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-400" />
                <span>Date:</span>
                <input
                  type="date"
                  value={travelDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white font-bold cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-slate-700 border border-slate-600 inline-block" /> Occupied
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-950 border border-emerald-500 inline-block" /> Available
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-sky-500 inline-block" /> Selected
                </span>
              </div>
            </div>

            {/* Bus Layout Box */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 max-w-md mx-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-bold text-slate-400 uppercase">
                <span className="flex items-center gap-1 text-sky-400">
                  <Bus className="w-4 h-4" /> Driver Cabin
                </span>
                <span>Bus Entrance Gate</span>
              </div>

              {/* 2x2 Grid Seats */}
              <div className="grid grid-cols-5 gap-2 items-center text-center">
                {Array.from({ length: Math.ceil(bus.totalSeats / 4) }).map((_, rowIndex) => {
                  const s1 = rowIndex * 4 + 1;
                  const s2 = rowIndex * 4 + 2;
                  const s3 = rowIndex * 4 + 3;
                  const s4 = rowIndex * 4 + 4;

                  return (
                    <React.Fragment key={`row-${rowIndex}`}>
                      {/* Left Pair */}
                      {[s1, s2].map((s) => {
                        if (s > bus.totalSeats) return <div key={`empty-${s}`} />;
                        const occupied = isSeatOccupied(s);
                        const isSelected = selectedSeats.includes(s);

                        return (
                          <button
                            key={s}
                            disabled={occupied}
                            onClick={() => toggleSeat(s)}
                            className={`h-11 rounded-xl text-xs font-extrabold transition-all flex flex-col items-center justify-center border ${
                              occupied
                                ? 'bg-slate-800/50 text-slate-600 border-slate-800 cursor-not-allowed'
                                : isSelected
                                ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-lg scale-105'
                                : 'bg-slate-900 text-emerald-300 border-emerald-600/50 hover:border-emerald-400 hover:bg-emerald-950/40'
                            }`}
                          >
                            <span>#{s}</span>
                          </button>
                        );
                      })}

                      {/* Aisle Space */}
                      <div className="text-[10px] text-slate-600 font-mono">
                        R{rowIndex + 1}
                      </div>

                      {/* Right Pair */}
                      {[s3, s4].map((s) => {
                        if (s > bus.totalSeats) return <div key={`empty-${s}`} />;
                        const occupied = isSeatOccupied(s);
                        const isSelected = selectedSeats.includes(s);

                        return (
                          <button
                            key={s}
                            disabled={occupied}
                            onClick={() => toggleSeat(s)}
                            className={`h-11 rounded-xl text-xs font-extrabold transition-all flex flex-col items-center justify-center border ${
                              occupied
                                ? 'bg-slate-800/50 text-slate-600 border-slate-800 cursor-not-allowed'
                                : isSelected
                                ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-lg scale-105'
                                : 'bg-slate-900 text-emerald-300 border-emerald-600/50 hover:border-emerald-400 hover:bg-emerald-950/40'
                            }`}
                          >
                            <span>#{s}</span>
                          </button>
                        );
                      })}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Selected Seats Footer & Proceed Button */}
            <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Selected Seats:</p>
                <p className="text-base font-extrabold text-sky-300">
                  {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None selected'}
                </p>
                <p className="text-xs text-slate-400">
                  Fare: <span className="text-white font-bold">{baseFareTotal.toLocaleString()} LKR</span>
                </p>
              </div>

              <button
                onClick={handleProceedToPassenger}
                disabled={selectedSeats.length === 0}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs uppercase shadow-lg transition-all"
                id="proceed-to-passenger-btn"
              >
                Proceed with {selectedSeats.length} Seat(s) →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PASSENGER DETAILS FORM */}
        {step === 'passenger' && (
          <form onSubmit={handleProceedToPayment} className="space-y-4">
            <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider">
              Passenger Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-sky-400" /> Passenger Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kasun Bandara"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  id="passenger-name-input"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Sri Lankan NIC or Passport
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 199428100123 / 942810123V"
                  value={nicOrPassport}
                  onChange={(e) => setNicOrPassport(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  id="passenger-nic-input"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-400" /> Mobile Number (for Delay SMS alerts)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +94 77 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  id="passenger-phone-input"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" /> Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. kasun@example.lk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  id="passenger-email-input"
                />
              </div>
            </div>

            {/* Optional Addons */}
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 space-y-3 pt-3">
              <p className="text-xs font-bold text-slate-300 uppercase">Trip Protection & Addons:</p>

              <label className="flex items-center justify-between text-xs font-medium text-slate-200 cursor-pointer">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={includeInsurance}
                    onChange={(e) => setIncludeInsurance(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700"
                  />
                  <span>NTC Transit Insurance Cover (LKR 150/passenger)</span>
                </div>
                <span className="font-bold text-emerald-400">+{selectedSeats.length * 150} LKR</span>
              </label>

              <label className="flex items-center justify-between text-xs font-medium text-slate-200 cursor-pointer">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={extraLuggage}
                    onChange={(e) => setExtraLuggage(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-700"
                  />
                  <span>Extra Heavy Luggage Storage Space (&gt;20kg)</span>
                </div>
                <span className="font-bold text-emerald-400">+300 LKR</span>
              </label>
            </div>

            <div className="flex justify-between items-center pt-4">
              <button
                type="button"
                onClick={() => setStep('seats')}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
              >
                ← Back to Seats
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase shadow"
                id="proceed-to-payment-btn"
              >
                Proceed to Checkout ({grandTotalLKR.toLocaleString()} LKR) →
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: PAYMENT METHOD */}
        {step === 'payment' && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-sky-400 uppercase tracking-wider">
              Select Payment Method
            </h3>

            {/* Payment Method Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-center space-y-1 ${
                  paymentMethod === 'card'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                <CreditCard className="w-5 h-5 mx-auto" />
                <span>Card (Visa/Master)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('ezcash')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-center space-y-1 ${
                  paymentMethod === 'ezcash'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                <Phone className="w-5 h-5 mx-auto text-amber-400" />
                <span>eZ Cash / M-Cash</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('frimi')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-center space-y-1 ${
                  paymentMethod === 'frimi'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                <Sparkles className="w-5 h-5 mx-auto text-emerald-400" />
                <span>FriMi Mobile</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('bank')}
                className={`p-3 rounded-xl border text-xs font-bold transition-all text-center space-y-1 ${
                  paymentMethod === 'bank'
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700'
                }`}
              >
                <ShieldCheck className="w-5 h-5 mx-auto text-indigo-400" />
                <span>Internet Banking</span>
              </button>
            </div>

            {/* Payment Fields Simulation */}
            <div className="bg-slate-800/90 p-5 rounded-2xl border border-slate-700 space-y-4">
              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300">Card Number</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white mt-1 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-300">Expiry MM/YY</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white mt-1 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-300">CVC / CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white mt-1 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {(paymentMethod === 'ezcash' || paymentMethod === 'frimi') && (
                <div>
                  <label className="text-xs font-bold text-slate-300">
                    Enter Mobile Wallet Phone Number (+94)
                  </label>
                  <input
                    type="tel"
                    placeholder="077 123 4567"
                    value={mobileWalletNo}
                    onChange={(e) => setMobileWalletNo(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white mt-1 font-mono"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    An OTP prompt will be sent to your mobile wallet app to approve payment.
                  </p>
                </div>
              )}

              {paymentMethod === 'bank' && (
                <div className="text-xs text-slate-300 space-y-1">
                  <p className="font-bold text-emerald-400">Direct Sri Lanka Bank Payment Gateways:</p>
                  <p>Supports Commercial Bank (ComBank Digital), Sampath Vishwa, HNB Digital, BOC Smart Pay.</p>
                </div>
              )}
            </div>

            {/* Total Fare Summary */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase">Grand Total Payable</p>
                <p className="text-2xl font-black text-emerald-400">
                  LKR {grandTotalLKR.toLocaleString()}
                </p>
              </div>

              <button
                onClick={handleCompletePayment}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-950/60"
                id="pay-now-btn"
              >
                Pay & Issue E-Ticket Now
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: DIGITAL E-TICKET CONFIRMATION PASS */}
        {step === 'confirmation' && confirmedTicket && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl border border-emerald-500/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black text-white">Seat Booking Confirmed!</h3>
              <p className="text-xs text-slate-300">
                Your NTC digital e-ticket pass has been issued and stored in your profile.
              </p>
            </div>

            {/* Visual Digital E-Ticket Pass Card */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <Bus className="w-5 h-5 text-sky-400" />
                  <span className="font-extrabold text-sm text-white">
                    {confirmedTicket.routeNumber} Boarding Pass
                  </span>
                </div>
                <span className="text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded border border-emerald-500/30">
                  Ref: {confirmedTicket.bookingId}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Passenger</p>
                  <p className="font-bold text-white text-sm">{confirmedTicket.passengerName}</p>
                  <p className="text-[11px] text-slate-400">{confirmedTicket.nicOrPassport}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Date & Departure</p>
                  <p className="font-bold text-sky-300 text-sm">{confirmedTicket.travelDate}</p>
                  <p className="text-[11px] text-slate-300">{confirmedTicket.departureTime}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Seat Number(s)</p>
                  <p className="font-black text-emerald-400 text-base">
                    #{confirmedTicket.seats.join(', #')}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">From Terminal:</span>
                  <span className="font-bold text-white">{confirmedTicket.fromTerminal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">To Destination:</span>
                  <span className="font-bold text-white">{confirmedTicket.toTerminal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bus Operator & Reg:</span>
                  <span className="font-bold text-sky-300">
                    {confirmedTicket.operator} ({confirmedTicket.busNumber})
                  </span>
                </div>
              </div>

              {/* QR Code Graphic & Verification */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl">
                    <QrCode className="w-10 h-10 text-slate-950" />
                  </div>
                  <div className="text-[11px] text-slate-400">
                    <p className="font-bold text-slate-200">Scan at Terminal Gate</p>
                    <p>Present digital pass on phone</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Total Paid</p>
                  <p className="text-lg font-black text-emerald-400">
                    LKR {confirmedTicket.totalAmountLKR.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download / Print PDF
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase shadow"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
