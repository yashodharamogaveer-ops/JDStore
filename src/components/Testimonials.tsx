import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Check, Quote } from 'lucide-react';

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 14 } }
  };

  // Colored backgrounds for avatars based on user names
  const colors = [
    "bg-sky-500",
    "bg-orange-500",
    "bg-emerald-500",
    "bg-indigo-500"
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-600 font-extrabold text-[10px] tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
            Customer Feedback
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            What Our Customers Say in Kundapura
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            Over the years, we have served thousands of families across coastal Karnataka. Here are reviews from verified local buyers who trust us for their home upgrades.
          </p>
        </div>

        {/* Testimonials Masonry or Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((t, index) => {
            const avatarColor = colors[index % colors.length];
            const initials = t.name.split(' ').map(n => n[0]).join('');

            return (
              <motion.div
                key={t.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="bg-slate-50 border border-slate-100/80 p-6 sm:p-8 rounded-3xl relative flex flex-col justify-between text-left"
              >
                {/* Decorative absolute quotes block */}
                <Quote className="absolute right-6 top-6 w-10 h-10 text-slate-200/50 pointer-events-none" />

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4.5 h-4.5 ${
                          i < t.rating ? 'fill-orange-400 text-orange-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium italic">
                    "{t.text}"
                  </p>
                </div>

                {/* Customer Meta */}
                <div className="mt-6 pt-5 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Visual Avatar */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-extrabold text-xs tracking-wider shrink-0 ${avatarColor}`}>
                      {initials}
                    </div>

                    <div className="text-left">
                      <p className="text-xs font-extrabold text-slate-900">{t.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5">{t.location} • <span className="text-slate-400">{t.date}</span></p>
                    </div>
                  </div>

                  {/* Verified buyer label */}
                  {t.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-lg border border-sky-100/60">
                      <Check className="w-3 h-3 text-sky-600" />
                      <span>Verified Buyer</span>
                    </span>
                  )}
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
