import React, { useState } from 'react';
import { Bell, Calendar, Download, FileText, ChevronRight, Tag, Sparkles } from 'lucide-react';
import { NOTICES_DATA, EVENTS_DATA } from '../data/schoolData';
import { NoticeItem } from '../types/school';

interface NoticeBoardProps {
  onOpenModal: (modalType: 'admission' | 'fee' | 'cbse' | 'contact') => void;
}

export const NoticeBoard: React.FC<NoticeBoardProps> = ({ onOpenModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

  const categories = ['All', 'Admission', 'CBSE', 'Academic', 'Sports', 'General'];

  const filteredNotices = selectedCategory === 'All'
    ? NOTICES_DATA
    : NOTICES_DATA.filter((n) => n.category === selectedCategory);

  return (
    <section className="py-12 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Notice Board & Circulars (2/3 width) */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 flex flex-col justify-between">
            <div>
              {/* Notice Board Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-blue-950 flex items-center justify-center shadow-md">
                    <Bell className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-blue-950 font-serif">
                      Latest Notices & Circulars
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">Official announcements for students, parents & staff</p>
                  </div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-blue-900 text-white shadow-sm'
                          : 'text-slate-600 hover:text-blue-900 hover:bg-slate-200/60'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notice List */}
              <div className="divide-y divide-slate-100 mt-4 space-y-2">
                {filteredNotices.map((notice) => (
                  <div
                    key={notice.id}
                    onClick={() => setSelectedNotice(notice)}
                    className="py-4 px-3 hover:bg-blue-50/60 rounded-2xl transition-all cursor-pointer group flex items-start gap-4"
                  >
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-slate-100 group-hover:bg-blue-900 group-hover:text-white transition-colors shrink-0 p-1 text-center">
                      <span className="text-[10px] uppercase font-extrabold text-slate-500 group-hover:text-blue-200">
                        {notice.date.split('-')[1]}
                      </span>
                      <span className="text-lg font-black leading-none text-blue-950 group-hover:text-amber-400">
                        {notice.date.split('-')[2]}
                      </span>
                      <span className="text-[9px] text-slate-400 group-hover:text-blue-100">
                        {notice.date.split('-')[0]}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-900">
                          {notice.category}
                        </span>
                        {notice.isNew && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-blue-950 shadow-sm animate-pulse">
                            <Sparkles className="w-3 h-3" />
                            New
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-extrabold text-blue-950 group-hover:text-blue-800 transition-colors leading-snug">
                        {notice.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-1 mt-1">
                        {notice.description}
                      </p>
                    </div>

                    <div className="shrink-0 pt-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-amber-500 text-slate-600 group-hover:text-blue-950 flex items-center justify-center transition-all">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action bar */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">Showing {filteredNotices.length} notices</span>
              <button
                onClick={() => onOpenModal('admission')}
                className="font-bold text-blue-900 hover:text-amber-600 flex items-center gap-1 cursor-pointer"
              >
                <span>View Admission Prospectus</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Events & Calendar Widget (1/3 width) */}
          <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Subtle background graphic */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="flex items-center gap-3 pb-6 border-b border-blue-800/60">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-blue-950 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-serif text-white">Upcoming Events</h3>
                  <p className="text-xs text-blue-200">School Calendar 2026</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {EVENTS_DATA.map((event) => (
                  <div
                    key={event.id}
                    className="p-4 rounded-2xl bg-blue-900/40 hover:bg-blue-900/80 border border-blue-800/60 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between text-xs text-amber-400 font-bold mb-1">
                      <span>{event.date}</span>
                      <span className="text-[10px] text-blue-200 bg-blue-800/80 px-2 py-0.5 rounded">
                        {event.time}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-sm text-white group-hover:text-amber-300 transition-colors">
                      {event.title}
                    </h4>

                    <p className="text-xs text-blue-100/80 mt-1 line-clamp-2 font-normal">
                      {event.description}
                    </p>

                    <div className="mt-2 text-[11px] text-amber-200/90 font-medium">
                      📍 {event.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-blue-800/60">
              <button
                onClick={() => onOpenModal('cbse')}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-black text-xs uppercase tracking-wider text-center shadow-md transition-all cursor-pointer"
              >
                Download Full School Calendar (PDF)
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200">
            <button
              onClick={() => setSelectedNotice(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-blue-100 text-blue-900">
                {selectedNotice.category}
              </span>
              <span className="text-xs text-slate-500 font-medium">{selectedNotice.date}</span>
            </div>

            <h3 className="text-xl font-black text-blue-950 font-serif leading-snug mb-3">
              {selectedNotice.title}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {selectedNotice.description}
            </p>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setSelectedNotice(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedNotice(null);
                  onOpenModal('admission');
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-blue-950 font-extrabold text-xs cursor-pointer shadow"
              >
                Proceed / Contact Helpdesk
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
