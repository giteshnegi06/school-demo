import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/schoolData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-extrabold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>Community Voice & Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-blue-950 font-serif tracking-tight">
            What Parents & Successful Alumni Say
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Real stories from families whose children have excelled in competitive exams and holistic development.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-amber-500/20 absolute top-6 right-6" />

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic font-serif mb-6">
                  "{test.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200/80">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
                />
                <div>
                  <h3 className="font-extrabold text-blue-950 text-sm font-serif">
                    {test.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
