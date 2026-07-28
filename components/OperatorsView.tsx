'use client';

import React, { useState, useMemo } from 'react';
import { Bus, ShieldCheck, PhoneCall, MapPin, Search, Star, ExternalLink, Ticket, CheckCircle2, Building2, Users } from 'lucide-react';
import { SAMPLE_BUS_ROUTES, BusRoute } from '@/lib/busData';

interface OperatorsViewProps {
  onSelectBookBus: (bus: BusRoute) => void;
  onFilterOperatorRoutes: (operatorName: string) => void;
}

export interface OperatorInfo {
  id: string;
  name: string;
  shortCode: string;
  type: 'SLTB' | 'Private Luxury' | 'Expressway Partner';
  headquarters: string;
  hotline: string;
  rating: number;
  totalFleet: number;
  featuredRoutes: string[];
  description: string;
  amenities: string[];
}

export const SRI_LANKA_OPERATORS: OperatorInfo[] = [
  {
    id: 'op-sltb',
    name: 'Sri Lanka Transport Board (SLTB)',
    shortCode: 'SLTB Central',
    type: 'SLTB',
    headquarters: 'Narahenpita, Colombo 05 / Bastian Mawatha Depot',
    hotline: '1955 / +94 11 258 1120',
    rating: 4.8,
    totalFleet: 5200,
    featuredRoutes: ['Route 01 (Colombo ↔ Kandy)', 'Route 02 (Colombo ↔ Galle)', 'Route 15 (Colombo ↔ Jaffna)', 'Route 99 (Colombo ↔ Badulla)'],
    description: 'The national public transport authority of Sri Lanka, operating island-wide Red Buses, Intercity AC Expressways, and provincial semi-luxury coaches.',
    amenities: ['Air Conditioning', 'Luggage Bay', 'Reading Lights', 'Government Regulated Fares'],
  },
  {
    id: 'op-ruhunu',
    name: 'Ruhunu Highway Express Lines',
    shortCode: 'Ruhunu Express',
    type: 'Private Luxury',
    headquarters: 'Makumbura MMC, Kottawa & Galle MMC',
    hotline: '+94 91 223 4567',
    rating: 4.9,
    totalFleet: 180,
    featuredRoutes: ['EX 1-01 (Makumbura ↔ Galle Expressway)', 'EX 1-02 (Makumbura ↔ Matara Expressway)', 'EX 1-05 (Makumbura ↔ Hambantota)'],
    description: 'Premier private expressway operator specializing in 1-hour Southern Expressway transit with Volvo B7R and Yutong luxury coaches.',
    amenities: ['Air Conditioning', 'Free High-Speed Wi-Fi', 'USB Charging Ports', 'Reclining Ergonomic Seats'],
  },
  {
    id: 'op-northern',
    name: 'Northern Highway Express Lines',
    shortCode: 'Northern Express',
    type: 'Private Luxury',
    headquarters: 'Bastian Mawatha Terminal, Colombo & Jaffna Central',
    hotline: '+94 21 222 3489',
    rating: 4.95,
    totalFleet: 95,
    featuredRoutes: ['Route 15-1 (Colombo ↔ Jaffna Super Luxury)', 'Route 15-4 (Colombo ↔ Vavuniya / Kilinochchi)'],
    description: 'Specialized long-distance northern highway lines offering luxury night sleeper coaches and multi-axle Volvo express buses.',
    amenities: ['Air Conditioning', 'Reclining Sleeper Seats', 'USB Ports', 'Individual Reading Lamps', 'Blanket Service'],
  },
  {
    id: 'op-highland',
    name: 'Highland Central Express Lines',
    shortCode: 'Highland Express',
    type: 'Expressway Partner',
    headquarters: 'Goods Shed Bus Terminal, Kandy',
    hotline: '+94 81 222 4500',
    rating: 4.75,
    totalFleet: 120,
    featuredRoutes: ['Route 01-AC (Colombo ↔ Kandy Intercity)', 'Route 79 (Kandy ↔ Nuwara Eliya)', 'Route 18 (Kandy ↔ Batticaloa)'],
    description: 'Intercity AC coach operators navigating mountain passes, Kadugannawa slopes, and Central Province trunk roads.',
    amenities: ['Air Conditioning', 'Wi-Fi', 'Adjustable Seats', 'Luggage Storage'],
  },
  {
    id: 'op-uva',
    name: 'Uva Provincial Transit Lines',
    shortCode: 'Uva Express',
    type: 'Private Luxury',
    headquarters: 'Badulla Main Bus Station',
    hotline: '+94 55 222 1200',
    rating: 4.85,
    totalFleet: 85,
    featuredRoutes: ['EX 2-01 (Colombo ↔ Badulla via Expressway)', 'Route 99-AC (Colombo ↔ Bandarawela / Ella)'],
    description: 'Connecting Colombo directly to Ella, Bandarawela, and Badulla via Southern Expressway & Ella Gap routes.',
    amenities: ['Air Conditioning', 'USB Charging', 'Reclining Seats', 'Panoramic View Windows'],
  },
];

export default function OperatorsView({ onSelectBookBus, onFilterOperatorRoutes }: OperatorsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'SLTB' | 'Private Luxury' | 'Expressway Partner'>('all');

  const filteredOperators = useMemo(() => {
    return SRI_LANKA_OPERATORS.filter((op) => {
      const matchesSearch =
        op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        op.headquarters.toLowerCase().includes(searchQuery.toLowerCase()) ||
        op.shortCode.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'all' || op.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, typeFilter]);

  return (
    <div className="min-h-screen bg-slate-950 text-white py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-sky-400 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/20">
            NTC Regulated Fleet
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Sri Lanka Bus Transport Operators
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Browse verified Government SLTB depots and registered Private Highway Coach operators running island-wide routes.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 justify-between items-center shadow-xl">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search operator name, depot, or route..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                typeFilter === 'all'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Operators ({SRI_LANKA_OPERATORS.length})
            </button>
            <button
              onClick={() => setTypeFilter('SLTB')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                typeFilter === 'SLTB'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              SLTB Public Depots
            </button>
            <button
              onClick={() => setTypeFilter('Private Luxury')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                typeFilter === 'Private Luxury'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Private Expressway Lines
            </button>
          </div>
        </div>

        {/* Operators List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOperators.map((operator) => {
            // Find sample bus routes matching this operator
            const matchingBuses = SAMPLE_BUS_ROUTES.filter((b) =>
              b.operator.toLowerCase().includes(operator.shortCode.toLowerCase()) ||
              b.operator.toLowerCase().includes(operator.name.toLowerCase()) ||
              (operator.type === 'SLTB' && b.operatorType === 'SLTB')
            );

            return (
              <div
                key={operator.id}
                className="bg-slate-900 border border-slate-800 hover:border-sky-500/40 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-5 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Top Row: Name & Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-md shrink-0 border ${
                          operator.type === 'SLTB'
                            ? 'bg-rose-950/80 text-rose-300 border-rose-800'
                            : 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                        }`}
                      >
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md border ${
                              operator.type === 'SLTB'
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            }`}
                          >
                            {operator.type}
                          </span>
                          <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {operator.rating}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-white">{operator.name}</h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{operator.description}</p>

                  {/* Depot Headquarters & Hotline */}
                  <div className="bg-slate-950/90 rounded-2xl p-3.5 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                      <span><strong>Headquarters:</strong> {operator.headquarters}</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-300 font-bold">
                      <PhoneCall className="w-4 h-4 shrink-0" />
                      <span><strong>Depot Hotline:</strong> {operator.hotline}</span>
                    </div>
                  </div>

                  {/* Operational Routes */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                      Major Routes Operated:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {operator.featuredRoutes.map((route, i) => (
                        <span
                          key={i}
                          className="bg-slate-950 text-slate-300 text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-800"
                        >
                          {route}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <Users className="w-4 h-4 text-sky-400" /> {operator.totalFleet}+ Verified Buses
                  </span>

                  <button
                    onClick={() => onFilterOperatorRoutes(operator.shortCode)}
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-md"
                  >
                    <span>View Schedules ({matchingBuses.length})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
