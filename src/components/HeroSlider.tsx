import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Award, GraduationCap, ShieldCheck, ArrowRight, Download, Users, CheckCircle2 } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface HeroSliderProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenModal, onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = SCHOOL_INFO.heroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative bg-slate-950 overflow-hidden">
      {/* Main Image Slider */}
      <div className="relative h-[350px] sm:h-[480px] md:h-[540px] lg:h-[620px] w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with Overlay */}
            <img
              src={slide.url}
              alt={slide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.05]"
            />

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-950/50 to-transparent flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
                <div className="max-w-3xl space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  
                  {/* Title */}
                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight drop-shadow-md">
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-blue-100 font-normal leading-relaxed max-w-2xl drop-shadow">
                    {slide.subtitle}
                  </p>

                  {/* Call to Actions */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onOpenModal('admission')}
                      className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-blue-950 font-semibold text-sm transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onOpenModal('cbse')}
                      className="px-6 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-medium text-sm border border-white/30 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>Documents</span>
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-blue-950/60 hover:bg-amber-500 text-white hover:text-blue-950 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-blue-950/60 hover:bg-amber-500 text-white hover:text-blue-950 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/50 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Quick Links Bar */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

          <div
            onClick={() => onOpenModal('admission')}
            className="bg-white rounded-lg p-4 border border-slate-200 flex items-center gap-3 transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-blue-900 text-sm">Admissions</h3>
              <p className="text-xs text-slate-600 mt-0.5">Apply Now</p>
            </div>
          </div>

          <div
            onClick={() => onOpenModal('fee')}
            className="bg-white rounded-lg p-4 border border-slate-200 flex items-center gap-3 transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-green-100 text-green-900 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-blue-900 text-sm">Fee Payment</h3>
              <p className="text-xs text-slate-600 mt-0.5">Pay Online</p>
            </div>
          </div>

          <div
            onClick={() => onNavigate('academics')}
            className="bg-white rounded-lg p-4 border border-slate-200 flex items-center gap-3 transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-900 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-blue-900 text-sm">Academics</h3>
              <p className="text-xs text-slate-600 mt-0.5">Learn More</p>
            </div>
          </div>

          <div
            onClick={() => onOpenModal('cbse')}
            className="bg-white rounded-lg p-4 border border-slate-200 flex items-center gap-3 transition-shadow hover:shadow-md cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-red-100 text-red-900 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-blue-900 text-sm">Documents</h3>
              <p className="text-xs text-slate-600 mt-0.5">CBSE Info</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
