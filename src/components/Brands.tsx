import { motion } from 'motion/react';
import { BRANDS } from '../data';
import { Award, CheckCircle } from 'lucide-react';

export default function Brands() {
  // Map brand names to unique UI color styles to mimic real logo vibes
  const brandStyles: Record<string, { bg: string, text: string, border: string, font: string }> = {
    "Samsung": { bg: "bg-[#0A47A1]/5", text: "text-[#0A47A1]", border: "hover:border-[#0A47A1]", font: "font-sans tracking-tight font-black italic" },
    "LG": { bg: "bg-[#A50034]/5", text: "text-[#A50034]", border: "hover:border-[#A50034]", font: "font-sans tracking-wide font-extrabold" },
    "Sony": { bg: "bg-black/5", text: "text-black", border: "hover:border-black", font: "font-mono tracking-[0.25em] font-black uppercase text-xs" },
    "Whirlpool": { bg: "bg-[#FFB300]/5", text: "text-[#E65100]", border: "hover:border-[#FFB300]", font: "font-sans tracking-normal font-bold" },
    "Haier": { bg: "bg-[#0D47A1]/5", text: "text-[#0D47A1]", border: "hover:border-[#0D47A1]", font: "font-sans tracking-wide font-extrabold uppercase" },
    "Vivo": { bg: "bg-[#4169E1]/5", text: "text-[#4169E1]", border: "hover:border-[#4169E1]", font: "font-sans tracking-wider font-extrabold italic" },
    "Oppo": { bg: "bg-[#008F53]/5", text: "text-[#008F53]", border: "hover:border-[#008F53]", font: "font-sans tracking-normal font-semibold" },
    "OnePlus": { bg: "bg-[#F5001C]/5", text: "text-[#F5001C]", border: "hover:border-[#F5001C]", font: "font-sans tracking-tighter font-extrabold" },
    "IFB": { bg: "bg-[#E60000]/5", text: "text-[#E60000]", border: "hover:border-[#E60000]", font: "font-sans tracking-widest font-black" },
    "Panasonic": { bg: "bg-[#003399]/5", text: "text-[#003399]", border: "hover:border-[#003399]", font: "font-sans tracking-tight font-black" },
    "Bosch": { bg: "bg-[#005691]/5", text: "text-[#005691]", border: "hover:border-[#005691]", font: "font-sans tracking-normal font-extrabold italic" }
  };

  return (
    <section id="brands" className="py-16 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header section with brand partnership emphasis */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-sky-100/70 border border-sky-100 text-sky-800 text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-full">
              <Award className="w-3.5 h-3.5" />
              <span>Official Sales Partner</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2.5 font-display tracking-tight">
              Authorized Dealerships & Top Brands
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-sans">
              All listed brands are directly sourced from manufacturers with official warranties. We are authorized partners in the Udupi district.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs font-semibold text-slate-600 bg-white border border-slate-100 px-4 py-2.5 rounded-2xl shadow-xs">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>100% Tax Invoices</span>
            </div>
            <span className="text-slate-200">|</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Direct Spare Parts</span>
            </div>
          </div>
        </div>

        {/* Brands Infinite Scrolling Marquee */}
        <div className="relative w-full overflow-hidden py-4">
          {/* Left and right fade gradients for premium visual overlay */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-10 pointer-events-none" />
          
          <div className="flex w-max gap-4 animate-marquee hover:[animation-play-state:paused] py-2">
            {[...BRANDS, ...BRANDS].map((brand, index) => {
              const style = brandStyles[brand.name] || { bg: "bg-slate-100", text: "text-slate-800", border: "hover:border-slate-300", font: "font-sans" };

              return (
                <div
                  key={`${brand.name}-${index}`}
                  className={`bg-white border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between h-32 w-56 shrink-0 text-left cursor-default transition-all duration-300 ${style.border} hover:shadow-md hover:-translate-y-1`}
                >
                  {/* Brand Typographic Placeholder acting as Logo */}
                  <div className={`w-fit px-3 py-1.5 rounded-lg ${style.bg} ${style.text} ${style.font} text-sm sm:text-base select-none`}>
                    {brand.logoUrl}
                  </div>

                  {/* Short Brand Detail Description */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 tracking-tight">
                      {brand.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 font-sans">
                      {brand.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
