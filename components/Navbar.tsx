'use client';

import React, { useState } from 'react';
import {
  Bus,
  Clock,
  Ticket,
  AlertTriangle,
  Bot,
  Menu,
  X,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Search,
  Building2,
  DollarSign,
  Info,
  Lock,
  Mail,
  UserPlus,
  Globe,
  ChevronDown,
  Check,
  Sun,
  Moon,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, Language } from '@/lib/LanguageContext';
import { useTheme } from '@/lib/ThemeContext';

interface NavbarProps {
  activeTab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy' | 'timetable';
  setActiveTab: (tab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy' | 'timetable') => void;
  savedTicketsCount: number;
  activeDelaysCount: number;
  onOpenAiAssistant: () => void;
  onOpenJoinUs: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  savedTicketsCount,
  activeDelaysCount,
  onOpenAiAssistant,
  onOpenJoinUs,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const handleNav = (tab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'si', label: 'සිංහල', flag: '🇱🇰' },
    { code: 'ta', label: 'தமிழ்', flag: '🇱🇰' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-lg">
      {/* Top Advisory Bar */}
      <div className="top-advisory-bar bg-gradient-to-r from-emerald-700 via-sky-700 to-indigo-800 text-xs py-1.5 px-4 text-white font-medium flex justify-between items-center overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/30 text-emerald-200 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-emerald-400/30">
            {t('ntcVerified')}
          </span>
          <span className="text-slate-100 text-[11px] sm:text-xs">
            {t('topbarNotice')}
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1 text-amber-200">
            <PhoneCall className="w-3 h-3" /> {t('helpline')}
          </span>
          <span className="hidden sm:inline-block text-slate-300">|</span>
          <span className="hidden sm:flex items-center gap-1 text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {t('secureBooking')}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-emerald-500 to-indigo-500 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Bus className="w-5 h-5 text-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-sky-300 transition-colors">
                  {t('brandTitle')}
                </span>
                <span className="text-[10px] font-bold bg-sky-500/20 text-sky-300 px-1.5 py-0.2 rounded border border-sky-400/30">
                  LK
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">{t('brandTagline')}</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5">
            <button
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2 rounded-xl text-sm transition-all flex items-center gap-2 ${
                activeTab === 'home'
                  ? 'bg-sky-600 text-white font-bold shadow-md shadow-sky-600/25 border border-sky-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
              }`}
              id="nav-home-btn"
            >
              <Bus className="w-4 h-4 shrink-0" /> {t('navHome')}
            </button>

            <button
              onClick={() => handleNav('routes')}
              className={`px-3.5 py-2 rounded-xl text-sm transition-all flex items-center gap-2 ${
                activeTab === 'routes'
                  ? 'bg-sky-600 text-white font-bold shadow-md shadow-sky-600/25 border border-sky-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
              }`}
              id="nav-routes-btn"
            >
              <Search className="w-4 h-4 shrink-0" /> {t('navRoutes')}
            </button>

            <button
              onClick={() => handleNav('delays')}
              className={`px-3.5 py-2 rounded-xl text-sm transition-all flex items-center gap-2 relative ${
                activeTab === 'delays'
                  ? 'bg-sky-600 text-white font-bold shadow-md shadow-sky-600/25 border border-sky-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
              }`}
              id="nav-delays-btn"
            >
              <AlertTriangle className={`w-4 h-4 shrink-0 ${activeTab === 'delays' ? 'text-amber-200' : 'text-amber-400'}`} /> {t('navDelays')}
              {activeDelaysCount > 0 && (
                <span className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                  activeTab === 'delays'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}>
                  {activeDelaysCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNav('fares')}
              className={`px-3.5 py-2 rounded-xl text-sm transition-all flex items-center gap-2 ${
                activeTab === 'fares'
                  ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/25 border border-emerald-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium'
              }`}
              id="nav-fares-btn"
            >
              <DollarSign className={`w-4 h-4 shrink-0 ${activeTab === 'fares' ? 'text-emerald-100' : 'text-emerald-400'}`} /> {t('navFares')}
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all shadow-sm focus:outline-none"
                id="language-switcher-desktop-btn"
                aria-label="Select Language"
              >
                <Globe className="w-4 h-4 text-sky-400" />
                <span>{languages.find((l) => l.code === language)?.label}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-40 bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl py-1 z-50 overflow-hidden"
                  >
                    <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold text-slate-400 border-b border-slate-800">
                      Select Language
                    </div>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-slate-800 transition-colors ${
                          language === lang.code ? 'text-sky-300 font-bold bg-sky-950/40' : 'text-slate-200'
                        }`}
                        id={`lang-opt-${lang.code}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm">{lang.flag}</span>
                          <span>{lang.label}</span>
                        </span>
                        {language === lang.code && <Check className="w-3.5 h-3.5 text-sky-400" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 text-amber-400 border border-slate-700 transition-all flex items-center justify-center shadow-sm focus:outline-none group"
              title={theme === 'dark' ? t('themeLight') : t('themeDark')}
              id="theme-toggle-desktop-btn"
              aria-label="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300 group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-sky-400 group-hover:-rotate-12 transition-transform" />
              )}
            </button>

            <button
              onClick={onOpenAiAssistant}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs font-semibold shadow-md flex items-center gap-2 border border-indigo-400/30 transition-all hover:scale-105"
              id="ai-assistant-header-btn"
            >
              <Bot className="w-4 h-4 text-sky-200 animate-pulse" /> {t('navAiAssistant')}
            </button>

            <button
              onClick={() => handleNav('routes')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-900/30 transition-transform active:scale-95 flex items-center gap-1.5"
              id="book-now-header-btn"
            >
              {t('bookSeatBtn')} <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle & Language Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Theme Toggle Button on Mobile Bar */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-800 text-amber-400 border border-slate-700 focus:outline-none flex items-center justify-center"
              title={theme === 'dark' ? t('themeLight') : t('themeDark')}
              id="theme-toggle-mobile-btn"
              aria-label="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-300" />
              ) : (
                <Moon className="w-4 h-4 text-sky-400" />
              )}
            </button>

            {/* Quick Language Toggle on Mobile Bar */}
            <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-[11px] font-bold">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded-md transition-all ${
                    language === lang.code
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  id={`mobile-lang-quick-${lang.code}`}
                >
                  {lang.code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={onOpenAiAssistant}
              className="p-2 rounded-lg bg-indigo-900/60 text-indigo-200 border border-indigo-700/50 text-xs font-medium flex items-center gap-1"
              id="ai-mobile-quick-btn"
            >
              <Bot className="w-4 h-4 text-sky-300" /> AI
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white focus:outline-none border border-slate-700"
              id="mobile-menu-toggle-btn"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2"
          >
            {/* Language Selector Selector Row in Mobile Menu */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 mb-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-2">
                <Globe className="w-3.5 h-3.5 text-sky-400" /> Select App Language / භාෂාව / மொழி:
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      language === lang.code
                        ? 'bg-sky-600 text-white shadow border border-sky-400/30'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                    id={`mobile-lang-drawer-${lang.code}`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleNav('home')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold flex items-center justify-between text-sm transition-all ${
                activeTab === 'home'
                  ? 'bg-sky-600 text-white font-bold border border-sky-400/40 shadow-md'
                  : 'text-slate-300 bg-slate-800/60 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Bus className="w-4 h-4 shrink-0" /> {t('navHome')}
              </span>
              <ChevronRight className={`w-4 h-4 ${activeTab === 'home' ? 'text-white' : 'text-slate-500'}`} />
            </button>

            <button
              onClick={() => handleNav('routes')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold flex items-center justify-between text-sm transition-all ${
                activeTab === 'routes'
                  ? 'bg-sky-600 text-white font-bold border border-sky-400/40 shadow-md'
                  : 'text-slate-300 bg-slate-800/60 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4 shrink-0" /> {t('navRoutes')}
              </span>
              <ChevronRight className={`w-4 h-4 ${activeTab === 'routes' ? 'text-white' : 'text-slate-500'}`} />
            </button>

            <button
              onClick={() => handleNav('delays')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold flex items-center justify-between text-sm transition-all ${
                activeTab === 'delays'
                  ? 'bg-sky-600 text-white font-bold border border-sky-400/40 shadow-md'
                  : 'text-slate-300 bg-slate-800/60 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <AlertTriangle className={`w-4 h-4 shrink-0 ${activeTab === 'delays' ? 'text-amber-200' : 'text-amber-400'}`} /> {t('navDelays')}
              </span>
              {activeDelaysCount > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                  activeTab === 'delays' ? 'bg-amber-400 text-slate-950' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {activeDelaysCount} {t('active')}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNav('fares')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold flex items-center justify-between text-sm transition-all ${
                activeTab === 'fares'
                  ? 'bg-emerald-600 text-white font-bold border border-emerald-400/40 shadow-md'
                  : 'text-slate-300 bg-slate-800/60 hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <DollarSign className={`w-4 h-4 shrink-0 ${activeTab === 'fares' ? 'text-emerald-100' : 'text-emerald-400'}`} /> {t('navFares')}
              </span>
              <ChevronRight className={`w-4 h-4 ${activeTab === 'fares' ? 'text-white' : 'text-slate-500'}`} />
            </button>

            {/* Quick Links Group */}
            <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => handleNav('privacy')}
                className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" /> {t('privacyPolicy')}
              </button>

              <button
                onClick={() => {
                  onOpenJoinUs();
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" /> {t('joinUs')}
              </button>
            </div>

            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onOpenAiAssistant();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl bg-indigo-900/80 border border-indigo-700/50 text-indigo-100 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4 text-sky-300" /> {t('navAiAssistant')}
              </button>
              <button
                onClick={() => handleNav('routes')}
                className="w-full py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
              >
                {t('bookSeatBtn')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

