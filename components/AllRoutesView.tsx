'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Bus,
  Layers,
  Zap,
} from 'lucide-react';
import { BusRoute, SAMPLE_BUS_ROUTES, SRI_LANKA_CITIES, BUS_CATEGORIES } from '@/lib/busData';
import RouteCard, { RouteCardSkeleton } from './RouteCard';

interface AllRoutesViewProps {
  initialSearchQuery?: {
    from?: string;
    to?: string;
    category?: string;
    highwayOnly?: boolean;
  };
  onSelectBookBus: (bus: BusRoute) => void;
  onSelectTrackBus: (bus: BusRoute) => void;
  onSelectTimetableBus?: (bus: BusRoute) => void;
}

const ITEMS_PER_PAGE = 8;

export default function AllRoutesView({
  initialSearchQuery,
  onSelectBookBus,
  onSelectTrackBus,
  onSelectTimetableBus,
}: AllRoutesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFrom, setSelectedFrom] = useState(initialSearchQuery?.from || 'all');
  const [selectedTo, setSelectedTo] = useState(initialSearchQuery?.to || 'all');
  const [selectedCategory, setSelectedCategory] = useState(initialSearchQuery?.category || 'all');
  const [highwayOnly, setHighwayOnly] = useState(initialSearchQuery?.highwayOnly || false);
  const [maxPrice, setMaxPrice] = useState<number>(3500);
  const [sortBy, setSortBy] = useState<'time' | 'price' | 'duration' | 'rating'>('time');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFiltering, setIsFiltering] = useState(false);

  const triggerFiltering = (action: () => void) => {
    setIsFiltering(true);
    action();
    setTimeout(() => {
      setIsFiltering(false);
    }, 280);
  };

  const resetFilters = () => {
    triggerFiltering(() => {
      setSearchTerm('');
      setSelectedFrom('all');
      setSelectedTo('all');
      setSelectedCategory('all');
      setHighwayOnly(false);
      setMaxPrice(3500);
      setSortBy('time');
      setCurrentPage(1);
    });
  };

  const filteredRoutes = useMemo(() => {
    return SAMPLE_BUS_ROUTES.filter((bus) => {
      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesQuery =
          bus.routeNumber.toLowerCase().includes(query) ||
          bus.title.toLowerCase().includes(query) ||
          bus.fromCity.toLowerCase().includes(query) ||
          bus.toCity.toLowerCase().includes(query) ||
          bus.operator.toLowerCase().includes(query) ||
          bus.busNumber.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // From city
      if (selectedFrom !== 'all' && bus.fromCity !== selectedFrom) return false;

      // To city
      if (selectedTo !== 'all' && bus.toCity !== selectedTo) return false;

      // Category
      if (selectedCategory !== 'all' && bus.category !== selectedCategory) return false;

      // Highway
      if (highwayOnly && !bus.highway) return false;

      // Max price
      if (bus.priceLKR > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price') return a.priceLKR - b.priceLKR;
      if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: time
      return a.departureTime.localeCompare(b.departureTime);
    });
  }, [searchTerm, selectedFrom, selectedTo, selectedCategory, highwayOnly, maxPrice, sortBy]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredRoutes.length / ITEMS_PER_PAGE));
  const paginatedRoutes = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredRoutes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRoutes, currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
              <Bus className="w-7 h-7 text-sky-400" />
              Sri Lanka Express Bus Routes & Timetables
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Explore 100+ verified National Transport Commission (NTC) & SLTB bus schedules across Sri Lanka.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Showing {filteredRoutes.length} active routes</span>
            <button
              onClick={resetFilters}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
            </button>
          </div>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 shadow-xl space-y-4">
          {/* Top Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                const val = e.target.value;
                triggerFiltering(() => {
                  setSearchTerm(val);
                  setCurrentPage(1);
                });
              }}
              placeholder="Search by Route Number (e.g. EX 1-01, Route 01), City, Operator, or Bus Number..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
              id="all-routes-search-input"
            />
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
            {/* From City */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Origin City
              </label>
              <select
                value={selectedFrom}
                onChange={(e) => {
                  const val = e.target.value;
                  triggerFiltering(() => {
                    setSelectedFrom(val);
                    setCurrentPage(1);
                  });
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                id="filter-from-city"
              >
                <option value="all">All Origins</option>
                {SRI_LANKA_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* To City */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Destination City
              </label>
              <select
                value={selectedTo}
                onChange={(e) => {
                  const val = e.target.value;
                  triggerFiltering(() => {
                    setSelectedTo(val);
                    setCurrentPage(1);
                  });
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                id="filter-to-city"
              >
                <option value="all">All Destinations</option>
                {SRI_LANKA_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Bus Type / Category */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Bus Service Type
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => {
                  const val = e.target.value;
                  triggerFiltering(() => {
                    setSelectedCategory(val);
                    setCurrentPage(1);
                  });
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                id="filter-category"
              >
                {BUS_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Slider */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex justify-between">
                <span>Max Fare</span>
                <span className="text-sky-400 font-bold">LKR {maxPrice}</span>
              </label>
              <input
                type="range"
                min="500"
                max="3500"
                step="100"
                value={maxPrice}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  triggerFiltering(() => {
                    setMaxPrice(val);
                    setCurrentPage(1);
                  });
                }}
                className="w-full accent-sky-500 cursor-pointer mt-1"
                id="filter-max-price-slider"
              />
            </div>

            {/* Sort Dropdown */}
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">
                Sort Schedules By
              </label>
              <select
                value={sortBy}
                onChange={(e) => {
                  const val = e.target.value as any;
                  triggerFiltering(() => {
                    setSortBy(val);
                  });
                }}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                id="filter-sort-by"
              >
                <option value="time">Departure Time</option>
                <option value="price">Lowest Price (LKR)</option>
                <option value="duration">Shortest Duration</option>
                <option value="rating">Highest User Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-bold">Active Filters:</span>
          {highwayOnly && (
            <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" /> Expressway Only
            </span>
          )}
          {selectedFrom !== 'all' && (
            <span className="bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded border border-sky-500/30">
              From: {selectedFrom}
            </span>
          )}
          {selectedTo !== 'all' && (
            <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
              To: {selectedTo}
            </span>
          )}
          {selectedCategory !== 'all' && (
            <span className="bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/30">
              Class: {selectedCategory}
            </span>
          )}
        </div>

        {/* Bus Routes List Grid */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: Math.min(8, paginatedRoutes.length || 8) }).map((_, idx) => (
              <RouteCardSkeleton key={idx} />
            ))}
          </div>
        ) : paginatedRoutes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {paginatedRoutes.map((bus) => (
              <RouteCard
                key={bus.id}
                bus={bus}
                onSelectBook={onSelectBookBus}
                onSelectTrack={onSelectTrackBus}
                onSelectTimetable={onSelectTimetableBus}
              />
            ))}
          </div>
        ) : (
          <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-12 text-center space-y-4">
            <Bus className="w-12 h-12 text-slate-500 mx-auto opacity-50" />
            <h3 className="text-xl font-bold text-white">No bus routes match your current filters.</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Try resetting your search query or expanding your max fare filter to view all available Sri Lankan bus schedules.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase shadow"
            >
              Reset Search & Filters
            </button>
          </div>
        )}

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
            <p className="text-xs text-slate-400 font-medium">
              Showing page <span className="text-white font-bold">{currentPage}</span> of{' '}
              <span className="text-white font-bold">{totalPages}</span>
            </p>

            <div className="flex items-center gap-1">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1 border border-slate-700"
                id="prev-page-btn"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              <div className="flex items-center gap-1 px-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                      currentPage === page
                        ? 'bg-sky-500 text-slate-950 shadow-md'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1 border border-slate-700"
                id="next-page-btn"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
