import React, { useState } from 'react';
import { Phone, Mail, MapPin, ShieldCheck, CreditCard, FileText, UserCheck, Bell, ChevronRight } from 'lucide-react';
import { SCHOOL_INFO, NOTICES_DATA } from '../data/schoolData';

interface TopBarProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenModal }) => {
  const [tickerPaused, setTickerPaused] = useState(false);

  return (
    <div className="bg-blue-900 text-slate-100 text-xs shadow-sm border-b border-blue-800">
      {/* Top Utility Links */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Contact & Affiliation Info */}
        <div className="flex flex-wrap items-center gap-3 text-slate-300">
          <div className="flex items-center gap-1 text-xs">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>CBSE {SCHOOL_INFO.cbseAffiliationNo}</span>
          </div>

          <a href={`tel:${SCHOOL_INFO.phone}`} className="flex items-center gap-1 hover:text-amber-300 transition-colors">
            <Phone className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden md:inline">{SCHOOL_INFO.phone}</span>
          </a>

          <a href={`mailto:${SCHOOL_INFO.email}`} className="hidden lg:flex items-center gap-1 hover:text-amber-300 transition-colors">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>{SCHOOL_INFO.email}</span>
          </a>

          <div className="hidden xl:flex items-center gap-1 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Jeori, District Shimla (H.P.)</span>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenModal('fee')}
            className="px-3 py-1 rounded text-xs bg-amber-500 hover:bg-amber-600 text-white font-semibold transition-colors cursor-pointer"
          >
            Pay Fee
          </button>

          <button
            onClick={() => onOpenModal('admission')}
            className="px-3 py-1 rounded text-xs bg-blue-700 hover:bg-blue-800 text-white font-semibold transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Scrolling Announcement Marquee Ticker */}
      <div className="bg-blue-950/90 border-t border-blue-900/60 py-1 sm:py-1.5 px-2 sm:px-4 flex items-center overflow-hidden">
        <div className="flex items-center gap-1 sm:gap-2 bg-amber-500 text-blue-950 px-1.5 sm:px-2.5 py-0.5 rounded font-extrabold text-[9px] sm:text-[11px] uppercase tracking-wider shrink-0 z-10 shadow-sm">
          <Bell className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-bounce shrink-0" />
          <span className="hidden sm:inline">Announcements</span>
          <span className="sm:hidden">News</span>
        </div>

        <div
          className="flex-1 overflow-hidden whitespace-nowrap ml-2 sm:ml-3 relative"
          onMouseEnter={() => setTickerPaused(true)}
          onMouseLeave={() => setTickerPaused(false)}
        >
          <div
            className={`inline-block animate-marquee ${tickerPaused ? 'pause-marquee' : ''}`}
            style={{ animationDuration: '35s' }}
          >
            {NOTICES_DATA.map((notice) => (
              <span key={notice.id} className="inline-flex items-center gap-1 sm:gap-2 mx-3 sm:mx-6 text-slate-200 text-[10px] sm:text-sm">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-400 inline-block shrink-0"></span>
                <span className="font-semibold text-amber-300 hidden sm:inline text-[9px]">[{notice.category}]</span>
                <span className="sm:hidden text-amber-300 text-[9px]">{notice.category}</span>
                <span className="hover:underline cursor-pointer" onClick={() => onOpenModal('admission')}>
                  {notice.title}
                </span>
                <span className="text-slate-400 text-[9px]">({notice.date})</span>
                <ChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-500 inline shrink-0" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
