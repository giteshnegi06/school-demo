import React, { useState } from 'react';
import { Monitor, Laptop, Microscope, BookOpen, Trophy, Bus, HeartPulse, Building2, Sparkles, ChevronRight, Check } from 'lucide-react';

interface FacilityItem {
  id: string;
  title: string;
  category: string;
  icon: any;
  image: string;
  shortDesc: string;
  fullDesc: string;
  specs: string[];
}

interface FacilitiesGridProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const FacilitiesGrid: React.FC<FacilitiesGridProps> = ({ onOpenModal }) => {
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  const facilities: FacilityItem[] = [
    {
      id: 'smart-class',
      title: 'Smart Digiclass Rooms',
      category: 'Digital Infrastructure',
      icon: Monitor,
      image: '/images/jps_school_life_1785561599475.jpg',
      shortDesc: '100% classrooms equipped with interactive flat panels, visual audio modules, and high-speed internet.',
      fullDesc: 'J.P.S. Jeori integrates cutting-edge educational technology into daily teaching. Every classroom features interactive touch smartboards, digital 3D animations, NCERT multimedia content, and central acoustic sound systems that turn complex concepts into engaging visual experiences.',
      specs: [
        'Interactive 75" Touchscreen Displays',
        '3D Scientific Visual Animation Modules',
        'Ergonomic Single & Dual Student Seating',
        'Climate Controlled & Well-Ventilated Rooms',
      ],
    },
    {
      id: 'science-labs',
      title: 'Science Laboratories',
      category: 'Academic Research',
      icon: Microscope,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop',
      shortDesc: 'Separate, spacious Physics, Chemistry, and Biology laboratories compliant with CBSE board standards.',
      fullDesc: 'Our science laboratories are designed for practical discovery. Equipped with high-precision optical microscopes, digital balances, chemical safety hoods, spectrophotometers, and physics apparatus for mechanics and optics experiments.',
      specs: [
        'CBSE Board Examination Verified Apparatus',
        'Individual Student Workbench Stations',
        'Fire Extinguishers & Emergency Eyewash',
        'Dedicated Lab Assistants & Demonstrators',
      ],
    },
    {
      id: 'computer-lab',
      title: 'Computer Lab',
      category: 'IT & Technology',
      icon: Laptop,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop',
      shortDesc: 'Advanced computer terminal laboratory with optical fiber broadband and robotics kits.',
      fullDesc: 'State-of-the-art computer center featuring 60+ high-speed workstations, licensed software for Python programming, Web Development, Graphic Design, and Arduino Robotics project kits.',
      specs: [
        'High-Speed Optical Fiber Internet (100 Mbps)',
        '1:1 Workstation Ratio Per Student',
        'Python, Java, Scratch & AI Software Suite',
        'Uninterrupted Power Backup (UPS)',
      ],
    },
    {
      id: 'library',
      title: 'Central Library & Reading Lounge',
      category: 'Knowledge Hub',
      icon: BookOpen,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop',
      shortDesc: 'Over 10,000 reference books, encyclopedia collections, national journals, and e-learning catalogs.',
      fullDesc: 'A serene sanctuary for inquisitive minds. The school library stocks classical literature, competitive exam prep guides (JEE/NEET/UPSC), national newspapers, educational magazines, and digital e-readers.',
      specs: [
        '10,000+ Titles Across Academic & Fiction Genres',
        'Automated Library Catalog & Barcode System',
        'Quiet Individual Study Cubicles',
        'Subscribed National Dailies & Science Periodicals',
      ],
    },
    {
      id: 'sports',
      title: 'Sports Complex & Athletics Ground',
      category: 'Sports & Health',
      icon: Trophy,
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop',
      shortDesc: 'Spacious outdoor grounds for Football, Cricket, Basketball, Volleyball, and indoor Table Tennis.',
      fullDesc: 'Physical fitness is integral to student life at J.P.S. Jeori. Our sprawling sports arena includes a standard athletic track, synthetic basketball court, football pitch, badminton court, and indoor chess/table tennis room.',
      specs: [
        'Qualified Physical Education Instructors',
        'Inter-House Sports Tournaments',
        'Coaching for CBSE Cluster Meets',
        'Modern Gymnasium & Yoga Studio',
      ],
    },
    {
      id: 'transport',
      title: 'Safe Fleet Transport',
      category: 'Student Safety',
      icon: Bus,
      image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=1000&auto=format&fit=crop',
      shortDesc: 'GPS-enabled school bus fleet covering Jeori, Rampur, Jhakri, and surrounding Shimla routes.',
      fullDesc: 'We operate a fleet of comfortable buses equipped with real-time GPS tracking, speed governors, first-aid kits, and trained female attendants ensuring safe commutes across the region.',
      specs: [
        'Real-time GPS Tracking App for Parents',
        'Speed Governors Fixed at 40 km/h Limit',
        'Experienced Drivers & Female Bus Attendants',
        'Direct Phone Contact with Transport In-charge',
      ],
    }
  ];

  return (
    <section id="facilities" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-2">
            Our Facilities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Modern infrastructure supporting learning and growth
          </p>
        </div>

        {/* Facilities Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {facilities.map((fac) => {
            const Icon = fac.icon;
            return (
              <div
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className="bg-slate-50 hover:bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* Image with Tag */}
                  <div className="relative h-40 sm:h-48 w-full overflow-hidden">
                    <img
                      src={fac.image}
                      alt={fac.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
                    
                    <span className="absolute top-3 left-3 bg-blue-950/90 backdrop-blur-md text-amber-400 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-full border border-amber-400/30">
                      {fac.category}
                    </span>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <h3 className="font-extrabold text-lg font-serif">{fac.title}</h3>
                      <div className="w-8 h-8 rounded-full bg-amber-500 text-blue-950 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {fac.shortDesc}
                    </p>

                    {/* Specs preview */}
                    <div className="mt-4 space-y-1.5">
                      {fac.specs.slice(0, 2).map((spec, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-slate-700 font-semibold">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-4 border-t border-slate-200/60 bg-slate-100/60 group-hover:bg-blue-50 transition-colors flex items-center justify-between text-xs font-bold text-blue-900">
                  <span>Explore Facility Details</span>
                  <ChevronRight className="w-4 h-4 text-amber-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Facility Detail Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 lg:p-8 shadow-2xl relative border border-slate-200">
            
            <button
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer z-10"
            >
              ✕
            </button>

            <div className="relative h-40 sm:h-56 rounded-lg sm:rounded-2xl overflow-hidden mb-4 sm:mb-6">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/40 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs font-bold uppercase text-amber-400">{selectedFacility.category}</span>
                <h3 className="text-2xl font-black font-serif">{selectedFacility.title}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed font-normal mb-6">
              {selectedFacility.fullDesc}
            </p>

            <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h4 className="text-xs font-extrabold uppercase text-blue-950 tracking-wider">
                Technical Specifications & Safety Protocols
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedFacility.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedFacility(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Back to Campus Overview
              </button>
              <button
                onClick={() => {
                  setSelectedFacility(null);
                  onOpenModal('admission');
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold text-xs cursor-pointer shadow"
              >
                Request Guided Campus Tour
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
