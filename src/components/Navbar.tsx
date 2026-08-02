import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, GraduationCap, Award, Phone, Calendar, BookOpen, Layers, Image as ImageIcon, FileCheck } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    {
      id: 'about',
      label: 'About Us',
      dropdown: [
        { id: 'about-overview', label: 'School Profile & Vision' },
        { id: 'principal-message', label: 'Principal\'s Message' },
        { id: 'management', label: 'Management Committee' },
        { id: 'faculty', label: 'Faculty & Educators' },
      ],
    },
    {
      id: 'academics',
      label: 'Academics',
      dropdown: [
        { id: 'curriculum', label: 'CBSE Curriculum Wings' },
        { id: 'pre-primary', label: 'Pre-Primary / Kindergarten' },
        { id: 'primary-middle', label: 'Primary & Middle School' },
        { id: 'senior-secondary', label: 'Sr. Secondary (Science/Commerce/Arts)' },
        { id: 'academic-calendar', label: 'Academic Calendar 2026-27' },
      ],
    },
    {
      id: 'admissions',
      label: 'Admissions',
      dropdown: [
        { id: 'admission-guidelines', label: 'Admission Guidelines' },
        { id: 'fee-structure', label: 'Fee Structure 2026-27' },
        { id: 'apply-online', label: 'Online Application Form', modal: 'admission' },
        { id: 'pay-fee', label: 'Pay Fee Online', modal: 'fee' },
      ],
    },
    { id: 'facilities', label: 'Infrastructure & Facilities' },
    { id: 'cbse-disclosure', label: 'CBSE Disclosures', modal: 'cbse' },
    { id: 'gallery', label: 'Photo & Video Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string, modal?: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (modal) {
      onOpenModal(modal as 'admission' | 'fee' | 'cbse' | 'contact');
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md border-b border-slate-200 py-2' : 'py-3'}`}>
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* School Logo & Name */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-900 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-lg font-bold text-blue-900 truncate">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="text-[10px] sm:text-xs text-slate-600 truncate">
                {SCHOOL_INFO.name}
              </span>
            </div>
          </div>

          {/* Desktop Menu Navigation */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => (
              <div
                key={item.id}
                className="relative group"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => handleNavClick(item.id, item.modal)}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                    activeSection === item.id
                      ? 'text-blue-900 bg-blue-50 border-b-2 border-amber-500'
                      : 'text-slate-700 hover:text-blue-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform" />}
                </button>

                {/* Dropdown Menu */}
                {item.dropdown && openDropdown === item.id && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {item.dropdown.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleNavClick(sub.id, sub.modal)}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition-colors flex items-center justify-between group/sub cursor-pointer"
                      >
                        <span>{sub.label}</span>
                        {sub.modal && <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Action</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={() => onOpenModal('admission')}
              className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-blue-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              Apply Online
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => onOpenModal('admission')}
              className="px-3 py-1.5 rounded-md bg-amber-500 text-blue-950 font-bold text-xs cursor-pointer shadow-sm"
            >
              Apply 2026
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-blue-950" /> : <Menu className="w-6 h-6 text-blue-950" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-2xl px-3 sm:px-4 pt-2 sm:pt-3 pb-4 sm:pb-6 space-y-1 sm:space-y-2 animate-in slide-in-from-top duration-300 max-h-[75vh] overflow-y-auto">
          {navItems.map((item) => (
            <div key={item.id} className="border-b border-slate-100 pb-1 sm:pb-2">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => handleNavClick(item.id, item.modal)}
                  className="w-full text-left py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-slate-800 hover:text-blue-900"
                >
                  {item.label}
                </button>
                {item.dropdown && (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                    className="p-1 text-slate-500 hover:text-blue-900"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.id ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>

              {/* Submenu for mobile */}
              {item.dropdown && openDropdown === item.id && (
                <div className="pl-3 sm:pl-4 py-1 space-y-0.5 sm:space-y-1 bg-slate-50 rounded-lg my-0.5 sm:my-1">
                  {item.dropdown.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleNavClick(sub.id, sub.modal)}
                      className="block w-full text-left py-1 sm:py-1.5 text-[11px] sm:text-xs text-slate-600 hover:text-blue-900 font-medium"
                    >
                      • {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => handleNavClick('', 'fee')}
              className="w-full py-2.5 rounded-lg bg-blue-900 text-white font-bold text-xs text-center shadow"
            >
              Pay Fee Online
            </button>
            <button
              onClick={() => handleNavClick('', 'cbse')}
              className="w-full py-2.5 rounded-lg bg-slate-800 text-amber-300 font-bold text-xs text-center border border-amber-400/40 shadow"
            >
              CBSE Documents
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
