import React, { useState } from 'react';
import { BookOpen, Sparkles, CheckCircle2, Award, ChevronRight, Layers, FileText } from 'lucide-react';

interface AcademicWingsProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const AcademicWings: React.FC<AcademicWingsProps> = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<string>('sr-sec');

  const wings = [
    {
      id: 'pre-primary',
      title: 'Pre-Primary Wing',
      classes: 'Nursery, LKG, UKG',
      age: '3 to 5 Years',
      icon: Sparkles,
      color: 'bg-rose-500',
      description: 'Foundational stage focusing on play-based learning, phonics, motor skill development, and sensory activities.',
      highlights: [
        'Activity-based playrooms & sensory walls',
        'Early phonics & English storytelling',
        'Basic numeracy & shape recognition',
        'Montessori learning kits & physical coordination',
      ],
      subjects: 'English, Hindi, Mathematics, Rhymes & Art, Environmental Studies (EVS)',
    },
    {
      id: 'primary',
      title: 'Primary Wing',
      classes: 'Classes I to V',
      age: '6 to 10 Years',
      icon: BookOpen,
      color: 'bg-emerald-500',
      description: 'Strengthening foundational literacy and mathematical skills through interactive smart boards and hands-on projects.',
      highlights: [
        'Interactive smart class multimedia lessons',
        'Vernacular & English language proficiency',
        'Environmental consciousness & nature walks',
        'Co-curricular clubs (Music, Dance, Art)',
      ],
      subjects: 'English, Hindi, Mathematics, EVS, Computer Literacy, Value Education, GK',
    },
    {
      id: 'middle',
      title: 'Middle Wing',
      classes: 'Classes VI to VIII',
      age: '11 to 13 Years',
      icon: Layers,
      color: 'bg-blue-600',
      description: 'Inquiry-based experiential learning introducing specialized science disciplines, mathematics problem solving, and social sciences.',
      highlights: [
        'Hands-on Physics, Chemistry & Biology lab experiments',
        'Introductory Coding & Computer Applications',
        'Sanskrit / Regional Third Language',
        'Inter-house debate, quiz & sports leagues',
      ],
      subjects: 'English, Hindi, Mathematics, Science (Phy/Chem/Bio), Social Science (Hist/Geo/Civics), Sanskrit/Third Language, IT',
    },
    {
      id: 'secondary',
      title: 'Secondary Wing',
      classes: 'Classes IX & X',
      age: '14 to 15 Years',
      icon: Award,
      color: 'bg-purple-600',
      description: 'Rigorous CBSE Board examination preparation, formative assessments, aptitude mapping, and competitive foundation drills.',
      highlights: [
        'CBSE NCERT Aligned Curriculum & Test Series',
        'Practical Board Lab Sessions',
        'Artificial Intelligence / Information Technology Skill Subjects',
        'Career Guidance & Psychological Counseling',
      ],
      subjects: 'English Language & Lit, Hindi Course A, Mathematics (Standard/Basic), Science, Social Science, Information Technology (402) / AI',
    },
    {
      id: 'sr-sec',
      title: 'Senior Secondary Wing',
      classes: 'Classes XI & XII',
      age: '16 to 18 Years',
      icon: BookOpen,
      color: 'bg-amber-500',
      description: 'Specialized academic streams with targeted coaching for JEE, NEET, CUET, CA Foundation, and UPSC Civil Services entry.',
      highlights: [
        'Science Stream: Physics, Chemistry, Mathematics (PCM) / Biology (PCB)',
        'Commerce Stream: Accountancy, Business Studies, Economics, Applied Math',
        'Humanities / Arts Stream: History, Political Science, Geography, Sociology',
        'State-of-the-Art Research Labs & Dedicated Library Counters',
      ],
      subjects: 'English Core, Physics, Chemistry, Mathematics, Biology, Accountancy, Business Studies, Economics, History, Pol. Science, Physical Ed, IP',
    }
  ];

  const currentWing = wings.find((w) => w.id === activeTab) || wings[4];

  return (
    <section id="academics" className="py-16 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-900 text-white text-xs font-extrabold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Academic Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-950 font-serif tracking-tight">
            CBSE Curriculum Wings & Academic Programs
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Structured educational pathways designed for holistic development from Nursery through Class XII.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {wings.map((wing) => {
            const Icon = wing.icon;
            const isActive = activeTab === wing.id;
            return (
              <button
                key={wing.id}
                onClick={() => setActiveTab(wing.id)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 shadow-sm cursor-pointer ${
                  isActive
                    ? 'bg-blue-950 text-amber-400 shadow-md ring-2 ring-amber-400/80 scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-200/80 hover:text-blue-950'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${wing.color}`}></span>
                <span>{wing.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Wing Details Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-300">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-black text-white ${currentWing.color}`}>
                {currentWing.classes}
              </span>
              <span className="text-xs font-bold text-slate-500">
                Age Group: {currentWing.age}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-blue-950 font-serif">
              {currentWing.title}
            </h3>

            <p className="text-slate-700 text-sm leading-relaxed">
              {currentWing.description}
            </p>

            {/* Key Highlights List */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
                Program Highlights & Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentWing.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subjects Box */}
            <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-100 text-xs">
              <strong className="text-blue-950 font-extrabold block mb-1">
                📚 Curriculum & Subjects Offered:
              </strong>
              <span className="text-slate-700 font-medium">
                {currentWing.subjects}
              </span>
            </div>

            {/* Action buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenModal('admission')}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold text-xs uppercase tracking-wider shadow transition-all cursor-pointer"
              >
                Apply For {currentWing.title}
              </button>
              <button
                onClick={() => onOpenModal('fee')}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all cursor-pointer"
              >
                Check Fee Structure
              </button>
            </div>

          </div>

          {/* Right Column: Visual Stream Box (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 text-white p-6 sm:p-8 rounded-3xl shadow-lg border border-blue-800/60 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-blue-950 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-base">CBSE Syllabus Guidelines</h4>
                <p className="text-xs text-blue-200">Aligned with NEP 2020 Framework</p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-blue-100">
              <div className="p-3 rounded-xl bg-blue-900/60 border border-blue-800">
                <strong className="text-amber-300 block mb-0.5">Comprehensive Evaluation (CCE):</strong>
                Formative unit tests, practical assessments, lab viva voce, and term examinations.
              </div>

              <div className="p-3 rounded-xl bg-blue-900/60 border border-blue-800">
                <strong className="text-amber-300 block mb-0.5">Digital E-Learning Access:</strong>
                Online study notes, sample question papers, NCERT solutions, and video tutorials.
              </div>

              <div className="p-3 rounded-xl bg-blue-900/60 border border-blue-800">
                <strong className="text-amber-300 block mb-0.5">Special Coaching Classes:</strong>
                After-school doubt clearance sessions for Board candidates (Classes X & XII).
              </div>
            </div>

            <button
              onClick={() => onOpenModal('cbse')}
              className="w-full py-2.5 rounded-xl bg-blue-800 hover:bg-blue-700 text-amber-300 font-bold text-xs border border-amber-400/40 cursor-pointer text-center"
            >
              Download CBSE Curriculum PDF
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
