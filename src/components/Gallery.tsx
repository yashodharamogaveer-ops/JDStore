import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'showroom', name: 'Showroom Floor' },
    { id: 'appliances', name: 'Appliances Lounge' },
    { id: 'electronics', name: 'Electronics Arena' },
    { id: 'delivery', name: 'Local Deliveries' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const handleOpenLightbox = (item: GalleryItem) => {
    // Find current index in full list to preserve navigation sequence
    const fullIndex = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    setLightboxIndex(fullIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-orange-500 font-extrabold text-[10px] tracking-wider uppercase bg-orange-50 px-3 py-1.5 rounded-full inline-block">
            Showroom Interior & Exterior
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Take a Virtual Showroom Tour
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            Take a sneak peek inside our multi-story retail showroom in Kundapura. Experience clean layouts, tactile testing benches, and dedicated brand consultation zones.
          </p>
        </div>

        {/* Gallery Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className="group relative rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/60 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Cover Layer overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-left">
                  <div className="self-end w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                    <Eye className="w-4 h-4" />
                  </div>

                  <div>
                    <span className="text-[10px] bg-sky-500 text-white font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md mb-2 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-white text-sm sm:text-base font-extrabold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-200 font-sans mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Custom Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-slate-950/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-55 border border-white/10 hover:scale-105"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-55 border border-white/10 hover:scale-105"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Image & Detail Card Container */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col space-y-4 max-h-[85vh] justify-center items-center relative"
              >
                {/* Main Image */}
                <div className="relative rounded-2xl overflow-hidden border border-white/10 max-h-[70vh] bg-slate-900 flex items-center justify-center shadow-2xl">
                  <img
                    src={GALLERY_ITEMS[lightboxIndex].image}
                    alt={GALLERY_ITEMS[lightboxIndex].title}
                    className="object-contain max-h-[70vh] max-w-full"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info Overlay Panel */}
                <div className="bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-white text-left max-w-xl w-full self-center flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 fill-sky-400/10" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-orange-500 text-white font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md">
                        {GALLERY_ITEMS[lightboxIndex].category}
                      </span>
                      <span className="text-slate-400 text-[10px] font-bold">Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}</span>
                    </div>
                    <h4 className="text-white text-sm sm:text-base font-extrabold mt-1.5 font-display">
                      {GALLERY_ITEMS[lightboxIndex].title}
                    </h4>
                    <p className="text-xs text-slate-300 font-sans mt-1">
                      {GALLERY_ITEMS[lightboxIndex].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-55 border border-white/10 hover:scale-105"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
