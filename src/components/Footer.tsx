import React from 'react';
import { GraduationCap, ShieldCheck, MapPin, Phone, Mail, ArrowUp, FileText, Award } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8 pb-8 sm:pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: School Overview & Branding (2 cols) */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-900 to-amber-600 p-0.5 border border-amber-400 flex items-center justify-center shrink-0">
                <div className="w-full h-full rounded-full bg-blue-950 flex items-center justify-center text-white">
                  <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6 text-amber-400" />
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-xl font-black font-serif text-white truncate">{SCHOOL_INFO.shortName}</h3>
                <p className="text-[10px] sm:text-xs font-bold text-amber-400 uppercase tracking-wide truncate">{SCHOOL_INFO.name}</p>
              </div>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed max-w-md">
              A premier co-educational CBSE Senior Secondary institution dedicated to academic mastery, scientific inquiry, moral integrity, and holistic physical education in the Rampur-Jeori valley, Shimla District.
            </p>

            <div className="p-3 rounded-2xl bg-blue-900/40 border border-blue-800/80 text-xs space-y-1">
              <div className="flex items-center gap-2 text-amber-300 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>CBSE Affiliation No: {SCHOOL_INFO.cbseAffiliationNo}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                School Code: {SCHOOL_INFO.schoolCode} | Recognized by Directorate of Higher Education, H.P.
              </p>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-xs">
            <h4 className="text-xs sm:text-sm font-extrabold uppercase font-serif text-amber-400 tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • School Profile & Principal Desk
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Academic Curriculum & Wings
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('admission')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Admission Guidelines 2026-27
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('facilities')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Smart Digiclass & Science Labs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Photo Gallery & Virtual Tour
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: CBSE Public Disclosures */}
          <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-xs">
            <h4 className="text-xs sm:text-sm font-extrabold uppercase font-serif text-amber-400 tracking-wider">
              CBSE Mandatory Hub
            </h4>
            <ul className="space-y-1 sm:space-y-2 text-slate-400">
              <li>
                <button onClick={() => onOpenModal('cbse')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Affiliation Grant Letter
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('cbse')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Building & Fire Safety Certificate
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('cbse')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • No Objection Certificate (NOC)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('cbse')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • School Management Committee (SMC)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('cbse')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  • Last 3-Year CBSE Results
                </button>
              </li>
              <li>
                <button onClick={() => onOpenModal('fee')} className="hover:text-amber-300 transition-colors cursor-pointer font-bold text-amber-400">
                  • Pay Student Fee Online
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Helpline */}
          <div className="space-y-2 sm:space-y-3 text-[11px] sm:text-xs">
            <h4 className="text-xs sm:text-sm font-extrabold uppercase font-serif text-amber-400 tracking-wider">
              Reach School Desk
            </h4>

            <div className="space-y-1 sm:space-y-2 text-slate-300 text-[10px] sm:text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 shrink-0" />
                <span>{SCHOOL_INFO.phone}</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span>{SCHOOL_INFO.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenModal('admission')}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-black text-xs uppercase tracking-wider text-center cursor-pointer shadow"
              >
                Apply Admission 2026
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs text-slate-500">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {SCHOOL_INFO.shortName}. All Rights Reserved.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
            <button
              onClick={() => onOpenModal('cbse')}
              className="hover:text-amber-300 transition-colors cursor-pointer text-[10px] sm:text-xs"
            >
              CBSE Disclosures
            </button>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={scrollToTop}
              className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-blue-900 hover:bg-amber-500 hover:text-blue-950 text-white font-bold text-[10px] sm:text-xs transition-all flex items-center gap-1 sm:gap-1.5 cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
