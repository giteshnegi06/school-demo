import React, { useState } from 'react';
import { Image as ImageIcon, Video, Maximize2, Sparkles, Play } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/schoolData';
import { GalleryItem } from '../types/school';

export const GallerySection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const filters = ['All', 'Campus', 'Academics', 'Sports', 'Events', 'Cultural'];

  const filteredItems = selectedFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedFilter);

  return (
    <section id="gallery" className="py-16 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Gallery
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Campus life and events
          </p>
        </div>

        {/* Video Virtual Tour Teaser Banner */}
        <div className="mb-10 relative rounded-lg overflow-hidden shadow-md border border-slate-700">
          <div className="relative h-48 sm:h-64 w-full">
            <img
              src="/images/jps_hero_campus_1785561571710.jpg"
              alt="Virtual Tour Teaser"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 to-transparent p-4 sm:p-8 flex flex-col justify-center max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Virtual Campus Tour
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 mt-1">
                Explore our campus online
              </p>

              <button
                onClick={() => setVideoModalOpen(true)}
                className="mt-3 w-fit px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-amber-500 text-blue-950 shadow-md font-extrabold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxItem(item)}
              className="relative rounded-lg sm:rounded-2xl overflow-hidden group cursor-pointer border border-slate-800 bg-slate-950 h-48 sm:h-64 shadow-lg hover:shadow-2xl transition-all"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity p-4 flex flex-col justify-end">
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500 text-blue-950 w-fit mb-1">
                  {item.category}
                </span>

                <h4 className="font-extrabold text-sm text-white font-serif group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h4>

                <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                  {item.description}
                </p>

                <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <button
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-1.5 sm:p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors cursor-pointer text-lg sm:text-xl"
            >
              ✕
            </button>

            <div className="max-h-[60vh] sm:max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] sm:max-h-[75vh] w-auto object-contain"
              />
            </div>

            <div className="p-3 sm:p-6 bg-slate-900 text-white">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-[10px] sm:text-xs font-extrabold uppercase px-2 sm:px-2.5 py-0.5 rounded bg-amber-500 text-blue-950">
                  {activeLightboxItem.category}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-400 hidden sm:inline">J.P.S. Jeori Official Media Gallery</span>
              </div>
              <h3 className="text-base sm:text-xl font-bold font-serif">{activeLightboxItem.title}</h3>
              <p className="text-[10px] sm:text-xs text-slate-300 mt-1">{activeLightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Virtual Tour Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
          <div className="relative max-w-3xl w-full bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800 shadow-2xl p-3 sm:p-6 text-center">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 p-1.5 sm:p-2 rounded-full bg-slate-800 text-white cursor-pointer text-lg"
            >
              ✕
            </button>

            <h3 className="text-base sm:text-xl font-bold font-serif text-amber-400 mb-1 sm:mb-2">
              J.P.S. Jeori Campus Video Walkthrough
            </h3>
            <p className="text-[10px] sm:text-xs text-slate-300 mb-3 sm:mb-6">
              Interactive campus preview showcasing smart rooms, laboratory blocks, and athletic facilities.
            </p>

            <div className="aspect-video bg-black rounded-2xl flex flex-col items-center justify-center p-8 border border-slate-800 relative overflow-hidden">
              <img
                src="/images/jps_hero_campus_1785561571710.jpg"
                alt="Campus Thumbnail"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-500 text-blue-950 flex items-center justify-center mx-auto shadow-2xl animate-pulse">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <div className="text-sm font-bold text-white">
                  3D Virtual Tour Loaded
                </div>
                <p className="text-xs text-slate-300 max-w-md">
                  Welcome to Jai Prakash Senior Secondary School, Jeori. Contact admissions cell to schedule an in-person campus tour.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-blue-950 font-bold text-xs cursor-pointer"
              >
                Close Video Player
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
