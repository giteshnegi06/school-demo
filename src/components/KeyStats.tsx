import React from 'react';
import { Award, GraduationCap, Users, BookOpen, Trophy, ShieldCheck } from 'lucide-react';

export const KeyStats: React.FC = () => {
  const stats = [
    {
      icon: Award,
      value: '25+',
      label: 'Years of Educational Service',
      description: 'Serving Shimla District since 1998',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: GraduationCap,
      value: '100%',
      label: 'CBSE Pass Percentage',
      description: 'Consistent Board Exam Excellence',
      color: 'from-blue-600 to-blue-800',
    },
    {
      icon: Users,
      value: '1200+',
      label: 'Enrolled Students',
      description: 'Nursery to Class XII Wings',
      color: 'from-emerald-600 to-emerald-800',
    },
    {
      icon: BookOpen,
      value: '60+',
      label: 'Qualified Teachers',
      description: 'Highly Experienced Educators',
      color: 'from-purple-600 to-purple-800',
    },
    {
      icon: Trophy,
      value: '15+',
      label: 'Sports & Clubs',
      description: 'Robotics, Athletics, Music & NCC',
      color: 'from-rose-600 to-rose-800',
    },
    {
      icon: ShieldCheck,
      value: '100%',
      label: 'Smart Digiclass Rooms',
      description: 'Interactive Multimedia Learning',
      color: 'from-teal-600 to-teal-800',
    },
  ];

  return (
    <section className="py-12 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">
            School at a Glance
          </h2>
          <p className="text-sm text-blue-100 mt-1">
            Key highlights and achievements
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-blue-800 rounded-lg p-4 text-center border border-blue-700"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-${stat.color.split('-')[1]}-100 text-${stat.color.split('-')[1]}-900 mx-auto flex items-center justify-center mb-2`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>

                <div className="text-xs sm:text-sm font-semibold text-blue-100 mt-1">
                  {stat.label}
                </div>

                <div className="text-[11px] sm:text-xs text-blue-200 mt-1">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
