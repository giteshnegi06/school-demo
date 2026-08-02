import React from 'react';
import { Quote, Award, BookOpen, Heart, Shield, Compass, Sparkles } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface PrincipalMessageProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const PrincipalMessage: React.FC<PrincipalMessageProps> = ({ onOpenModal }) => {
  return (
    <section id="about" className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Leadership & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-950 font-serif tracking-tight">
            Welcome from the Principal's Desk
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-sans">
            Guiding students toward academic rigor, moral character, and lifelong leadership.
          </p>
        </div>

        {/* Main Message Card */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-50 rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Principal Image & Badge (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Background Frame Accent */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-500 to-blue-900 opacity-20 blur-lg"></div>

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white h-full">
                <img
                  src={SCHOOL_INFO.principalPhoto}
                  alt={SCHOOL_INFO.principalName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter contrast-[1.03]"
                />

                {/* Name Badge Overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-blue-950 via-blue-950/90 to-transparent p-4 text-white">
                  <h3 className="text-xl font-bold font-serif text-amber-400">{SCHOOL_INFO.principalName}</h3>
                  <p className="text-xs text-blue-200 font-medium">{SCHOOL_INFO.principalQualification}</p>
                  <p className="text-[11px] text-amber-200/90 font-semibold mt-0.5">Principal, J.P.S. Jeori</p>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-4 -right-4 bg-amber-500 text-blue-950 font-black px-4 py-2 rounded-2xl shadow-xl border-2 border-white text-xs flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>24+ Years Leadership</span>
              </div>

            </div>
          </div>

          {/* Principal Statement Content (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
              <Quote className="w-8 h-8 text-amber-500/80 rotate-180 shrink-0" />
              <span className="font-serif italic text-base">"Education is not the learning of facts, but the training of the mind to think critically and act compassionately."</span>
            </div>

            <h3 className="text-2xl font-black text-blue-950 font-serif">
              Dear Parents, Students, and Esteemed Community Members,
            </h3>

            <p className="text-slate-700 text-sm leading-relaxed font-sans">
              At <strong>Jeori Public School, Jeori (J.P.S. Jeori)</strong>, we take immense pride in fostering an environment where every child discovers their unique intellectual and personal potential. Located in the picturesque foothill valley of Jeori, our school combines traditional values with modern technological advancements.
            </p>

            <p className="text-slate-700 text-sm leading-relaxed font-sans">
              Our CBSE-affiliated curriculum is designed to encourage inquiry, scientific temperament, physical endurance, and ethical values. From state-of-the-art digital smart classrooms to high-caliber science laboratories and expansive athletic fields, we provide holistic learning experiences that prepare students for competitive national examinations and global challenges.
            </p>

            <p className="text-slate-700 text-sm leading-relaxed font-sans font-medium text-blue-950">
              We invite you to explore our campus, witness our vibrant student life, and partner with us in shaping tomorrow's leaders.
            </p>

            {/* Core Values Grid */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
              
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                <BookOpen className="w-5 h-5 text-blue-900 mb-1" />
                <span className="text-xs font-bold text-blue-950">Academic Rigor</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                <Shield className="w-5 h-5 text-amber-600 mb-1" />
                <span className="text-xs font-bold text-blue-950">Moral Character</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                <Compass className="w-5 h-5 text-emerald-600 mb-1" />
                <span className="text-xs font-bold text-blue-950">Innovation</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                <Heart className="w-5 h-5 text-rose-600 mb-1" />
                <span className="text-xs font-bold text-blue-950">Empathy</span>
              </div>

            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenModal('admission')}
                className="px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                Schedule Campus Visit
              </button>

              <button
                onClick={() => onOpenModal('contact')}
                className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs transition-all cursor-pointer"
              >
                Speak with Admissions Cell
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
