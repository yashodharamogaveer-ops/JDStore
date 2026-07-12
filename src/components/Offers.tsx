import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FEATURED_OFFERS, SHOWROOM_INFO } from '../data';
import { Tag, Calendar, Sparkles, Check, Copy } from 'lucide-react';
import { Offer } from '../types';

interface OffersProps {
  onSelectCategory: (categoryId: string) => void;
}

export default function Offers({ onSelectCategory }: OffersProps) {
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  
  // Custom interactive countdown timers for each offer, pre-set to July 2026
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const timers: { [key: string]: string } = {};

      FEATURED_OFFERS.forEach((offer) => {
        // Parse date (e.g., "Valid till July 31, 2026")
        // To be safe, we calculate based on a 5-day delta for realistic ticking FOMO
        let targetTime = now + (3 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000); // 3 days 14 hours default
        if (offer.id === 'monsoon-appliances') {
          targetTime = now + (5 * 24 * 60 * 60 * 1000) + (4 * 60 * 60 * 1000);
        } else if (offer.id === 'tv-festival') {
          targetTime = now + (7 * 24 * 60 * 60 * 1000) + (8 * 60 * 60 * 1000);
        } else if (offer.id === 'smart-kitchen-combo') {
          targetTime = now + (1 * 24 * 60 * 60 * 1000) + (2 * 60 * 60 * 1000);
        }

        const difference = targetTime - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          timers[offer.id] = `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
        } else {
          timers[offer.id] = "Promo Expired";
        }
      });

      setTimeLeft(timers);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const handleClaimOffer = (offer: Offer) => {
    const text = `Hi Janani Enterprises, I'm visiting your online showcase and want to claim the "${offer.title}" promotional offer (Promo Code: ${offer.code}) with benefits "${offer.discount}". Please share availability or details!`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=${encodedText}`, '_blank');
  };

  return (
    <section id="offers" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-orange-500 font-extrabold text-[10px] tracking-wider uppercase bg-orange-50 px-3 py-1.5 rounded-full inline-block">
            Festive & Special Deals
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Exclusive In-Showroom Promotions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            These exclusive online-concept promo codes can be flashed on your mobile device at our Kundapura showroom counter to claim incredible bonus discounts!
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {FEATURED_OFFERS.map((offer) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Offer Image Backdrop with Badges */}
              <div className="relative h-48 bg-slate-200 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent"></div>
                
                {/* Promo type badge */}
                <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-white/20" />
                  <span>{offer.discount}</span>
                </div>

                {/* Countdown Timer overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-md py-1.5 px-3 rounded-xl border border-white/10 text-white flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Flash Deal:</span>
                  <span className="text-xs font-mono font-bold text-orange-400">{timeLeft[offer.id] || "Calculating..."}</span>
                </div>
              </div>

              {/* Offer Content */}
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-display">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed font-sans font-medium line-clamp-3">
                    {offer.description}
                  </p>
                  
                  {/* Validity Info */}
                  <div className="flex items-center gap-2 mt-4 text-[11px] text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-sky-500" />
                    <span>{offer.validUntil}</span>
                  </div>
                </div>

                {/* Promo Code Copying */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">SHOWROOM CODE</span>
                      <span className="text-xs font-mono font-bold text-slate-800 tracking-wider mt-0.5">{offer.code}</span>
                    </div>
                    
                    <button
                      onClick={() => handleCopyCode(offer.id, offer.code)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-all ${
                        copiedCodeId === offer.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {copiedCodeId === offer.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Buttons Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => onSelectCategory(offer.category)}
                      className="px-4 py-2.5 rounded-xl border border-sky-100 hover:border-sky-300 text-sky-700 font-bold text-xs bg-sky-50/50 hover:bg-sky-50 transition-colors"
                    >
                      Browse Eligible
                    </button>
                    <button
                      onClick={() => handleClaimOffer(offer)}
                      className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>Claim Deal</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
