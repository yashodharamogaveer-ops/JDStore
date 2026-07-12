import { SHOWROOM_INFO } from '../data';
import { Award, Facebook, Instagram, Youtube, ArrowUp, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900">
      
      {/* Upper Site-map directory */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Showroom Intro block */}
          <div className="lg:col-span-4 flex flex-col space-y-4 text-left">
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className="flex items-center gap-2 group w-fit">
              <div className="w-11 h-9 rounded-xl bg-sky-600 flex items-center justify-center text-white font-extrabold text-base shadow-md shrink-0">
                JD
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-extrabold tracking-tight text-white">
                  JDStore
                </span>
                <span className="text-[9px] tracking-wider font-bold text-orange-500 uppercase -mt-1">
                  Electronics & Home
                </span>
              </div>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The premier electronics, home appliances, and quality furniture showroom in Kundapura. Authorized multi-brand retail showroom since 1998, serving Shastri Circle and Udupi district families.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:border-sky-500 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Facebook page">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:border-orange-400 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Instagram page">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 hover:border-rose-500 hover:text-white flex items-center justify-center transition-all duration-300" aria-label="Youtube channel">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Sitemap Navigation links */}
          <div className="lg:col-span-2.5 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Quick Sitemap</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className="hover:text-sky-400 transition-colors">
                  Showroom Home
                </a>
              </li>
              <li>
                <a href="#categories" onClick={(e) => { e.preventDefault(); scrollToSection('categories'); }} className="hover:text-sky-400 transition-colors">
                  Product Categories
                </a>
              </li>
              <li>
                <a href="#offers" onClick={(e) => { e.preventDefault(); scrollToSection('offers'); }} className="hover:text-sky-400 transition-colors">
                  Special Promotions
                </a>
              </li>
              <li>
                <a href="#products" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }} className="hover:text-sky-400 transition-colors">
                  Best Seller Catalog
                </a>
              </li>
              <li>
                <a href="#emi-calculator" onClick={(e) => { e.preventDefault(); scrollToSection('emi-calculator'); }} className="hover:text-sky-400 transition-colors">
                  Consumer Finance EMI
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Address highlights */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Physical Store</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  NH 66, Near Shastri Circle, Kundapura, Karnataka - 576201
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="font-mono">{SHOWROOM_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-slate-400 break-all">{SHOWROOM_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Authorized Dealers assurance */}
          <div className="lg:col-span-2.5 text-left flex flex-col space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Brand Assurance</h4>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-900/60 flex flex-col space-y-2">
              <div className="flex items-center gap-1.5 text-sky-400 text-xs font-bold">
                <Award className="w-4.5 h-4.5" />
                <span>Authorized Showroom</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">
                Direct official dealership with Sony, Samsung, LG, Bosch, Whirlpool, and others. No grey market products.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright segment */}
      <div className="border-t border-slate-900/80 bg-slate-950 py-6 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="text-left font-sans">
            <p>© {currentYear} JDStore. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-600 mt-0.5">Designed and built as a modern digital store concept for client review.</p>
          </div>
          
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </footer>
  );
}
