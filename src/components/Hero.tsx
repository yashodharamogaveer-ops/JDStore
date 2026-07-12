import { ArrowRight, MessageSquare, ShieldCheck, Award, Star, Percent, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { SHOWROOM_INFO } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 15 } }
  };

  const rightWidgetVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 80, damping: 18, delay: 0.4 } }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-slate-950 font-sans">
      
      {/* 1. Full-Bleed Warm Luxury Home & Appliances Banner Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1920" 
          alt="JDStore luxury warm kitchen and smart appliances showroom" 
          className="w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Warm, cinematic multi-layered gradient dark overlay for elite typographic legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-slate-950/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/60 to-transparent z-10" />
      </div>

      {/* Premium warm amber/bronze and gold decorative glowing spots instead of heavy blue glow */}
      <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none z-10"></div>

      {/* Hero Content Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-24 md:py-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Typographic presentation & Core pitches */}
          <div className="lg:col-span-7 xl:col-span-8 text-left">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col space-y-6 md:space-y-8"
            >
              {/* Showroom Badge with high-contrast amber style */}
              <motion.div 
                variants={itemVariants}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/15 to-orange-500/15 border border-amber-500/30 backdrop-blur-md px-4 py-2 rounded-full w-fit shadow-md shadow-orange-500/5"
              >
                <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
                <span className="text-xs font-black text-amber-300 tracking-widest uppercase font-mono">
                  Authorized Multi-Brand Dealership
                </span>
              </motion.div>

              {/* Immersive Bold Headline with high-contrast elegant typography */}
              <motion.h1 
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] tracking-tight font-display"
              >
                Your Trusted Electronics & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400">
                  Home Appliances
                </span> Destination
              </motion.h1>

              {/* High-Contrast elegant description block */}
              <motion.p 
                variants={itemVariants}
                className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl"
              >
                Welcome to <strong className="text-white font-bold">JDStore</strong> (formerly Janani Enterprises). Experience premium showroom luxury in Shastri Circle, Kundapura. Discover global smart televisions, luxury smart home appliances, and elegant custom woodwork with authentic brand warranties and instant 0% downpayment finance options.
              </motion.p>

              {/* Google Reviews and Trust Elements */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap items-center gap-6 py-4 border-y border-white/10"
              >
                <div className="flex items-center gap-1 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-black text-white ml-2">4.9 / 5.0 Rating</span>
                </div>
                <div className="text-xs text-slate-300 font-medium tracking-wide">
                  Trusted by <strong className="text-amber-400 font-bold">2,500+ Local Families</strong> across Kundapura & Udupi District
                </div>
              </motion.div>

              {/* Call To Actions with warmer visual weight */}
              <motion.div 
                variants={itemVariants}
                className="flex flex-wrap gap-4 pt-2"
              >
                <button
                  onClick={() => scrollToSection('categories')}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-sm shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Explore Live Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=Hi%20JDStore,%20I'm%20visiting%20your%20online%20showroom%20and%20would%20like%20to%20know%20more%20about%20the%20current%20festive%20offers%20on%20TVs%20and%20Refrigerators.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/10 border border-white/10 hover:border-emerald-500/40 hover:bg-white/15 text-white font-extrabold text-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                  <span>Contact Showroom Experts</span>
                </a>
              </motion.div>

              {/* Bottom Core Trust Badges */}
              <motion.div 
                variants={itemVariants}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-slate-400"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-300">Official Brand Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Percent className="w-5 h-5 text-amber-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-300">0% Interest No-Cost EMI</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <Award className="w-5 h-5 text-orange-400 shrink-0" />
                  <span className="text-xs font-bold text-slate-300">100% Genuine Dealer</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Premium Interactive Information Glass Widgets */}
          <div className="lg:col-span-5 xl:col-span-4 hidden lg:block text-left">
            <motion.div
              variants={rightWidgetVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Card 1: Visit & Timings Info */}
              <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-full pointer-events-none" />
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Live Showroom</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Near Shastri Circle, NH 66, Kundapura, Karnataka - 576201
                    </p>
                    <div className="mt-4 flex flex-col gap-1 text-[11px] font-semibold text-slate-300">
                      <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Mon-Sat: {SHOWROOM_INFO.hours.weekdays}</p>
                      <p className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Sunday: {SHOWROOM_INFO.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Interactive Smart Promo highlights */}
              <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/20 to-transparent rounded-bl-full pointer-events-none" />
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-400/20 flex items-center justify-center text-orange-400 shrink-0">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Exclusive Offers</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Enjoy exchange bonuses, seasonal discounts, and instant cashback partner tie-ups on your smart gadgets.
                    </p>
                    <div className="mt-4">
                      <button 
                        onClick={() => scrollToSection('offers')}
                        className="text-xs font-black text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors uppercase tracking-wider cursor-pointer"
                      >
                        <span>Check Active Deals</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Finance Assurance widget */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold text-slate-200">Instant Loan Approvals in 10 Mins</span>
                </div>
                <span className="text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded uppercase tracking-wider">Bajaj & HDB</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
