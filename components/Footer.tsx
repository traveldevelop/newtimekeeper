'use client';

import React from 'react';
import { Bus, PhoneCall, ShieldCheck, MapPin, ExternalLink, Heart } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

interface FooterProps {
  onNavTab: (tab: 'home' | 'routes' | 'tracking' | 'tickets' | 'delays' | 'operators' | 'fares' | 'about' | 'contact' | 'privacy') => void;
  onOpenJoinUs?: () => void;
}

export default function Footer({
  onNavTab,
  onOpenJoinUs,
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
        {/* Column 1: Brand Info */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500 text-slate-950 flex items-center justify-center font-black">
              <Bus className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold text-white tracking-tight">{t('brandTitle')}</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            {t('footerDesc')}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
              {t('ntcVerified')}
            </span>
            <span className="text-[10px] font-bold bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded border border-sky-500/30">
              24/7 {t('navTracking')}
            </span>
            {onOpenJoinUs && (
              <button
                onClick={onOpenJoinUs}
                className="text-[10px] font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-2.5 py-0.5 rounded border border-amber-500/40 transition-colors"
              >
                + {t('joinUs')}
              </button>
            )}
          </div>
        </div>

        {/* Column 2: Emergency Helplines */}
        <div className="space-y-2">
          <h4 className="font-bold text-white text-sm uppercase tracking-wider">{t('contactSupport')}</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-amber-300 font-bold">
              <PhoneCall className="w-3.5 h-3.5" /> {t('helpline')}
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-sky-400" /> NTC Support: 1955
            </li>
            <li className="flex items-center gap-2 text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" /> SLTB Central Depot: +94 11 258 1120
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Navigation */}
        <div className="space-y-2">
          <h4 className="font-bold text-white text-sm uppercase tracking-wider">{t('quickLinks')}</h4>
          <ul className="space-y-1.5">
            <li>
              <button
                onClick={() => onNavTab('routes')}
                className="hover:text-sky-300 transition-colors"
              >
                {t('navRoutes')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('tracking')}
                className="hover:text-sky-300 transition-colors"
              >
                {t('navTracking')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('fares')}
                className="hover:text-emerald-300 font-semibold text-emerald-400 transition-colors"
              >
                {t('navFares')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('operators')}
                className="hover:text-sky-300 transition-colors"
              >
                {t('operators')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('delays')}
                className="hover:text-amber-300 transition-colors"
              >
                {t('navDelays')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('tickets')}
                className="hover:text-emerald-300 transition-colors"
              >
                {t('navTickets')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Company */}
        <div className="space-y-2">
          <h4 className="font-bold text-white text-sm uppercase tracking-wider">Company & Legal</h4>
          <ul className="space-y-1.5">
            <li>
              <button
                onClick={() => onNavTab('about')}
                className="hover:text-sky-300 transition-colors"
              >
                {t('aboutUs')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('contact')}
                className="hover:text-emerald-300 transition-colors"
              >
                {t('contactUs')}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavTab('privacy')}
                className="hover:text-amber-300 transition-colors"
              >
                {t('privacyPolicy')}
              </button>
            </li>
            {onOpenJoinUs && (
              <li>
                <button
                  onClick={onOpenJoinUs}
                  className="hover:text-amber-400 transition-colors font-bold text-amber-300"
                >
                  {t('joinUs')}
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
        <p>© 2026 LankaExpress. {t('rightsReserved')}</p>
        <div className="flex items-center gap-4">
          <button onClick={() => onNavTab('about')} className="hover:text-slate-300">
            {t('aboutUs')}
          </button>
          <button onClick={() => onNavTab('privacy')} className="hover:text-slate-300">
            {t('privacyPolicy')}
          </button>
          <button onClick={() => onNavTab('contact')} className="hover:text-slate-300">
            {t('contactUs')}
          </button>
        </div>
      </div>
    </footer>
  );
}
