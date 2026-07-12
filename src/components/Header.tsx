import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Search, Menu, X, MessageSquare, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOWROOM_INFO, PRODUCTS } from '../data';
import { Product } from '../types';

interface HeaderProps {
  onSearch: (query: string) => void;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
}

export default function Header({ onSearch, onSelectProduct, searchQuery }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const scrollToSection = (id: string) => {
    const wasMenuOpen = isMobileMenuOpen;
    setIsMobileMenuOpen(false);
    
    // Using a delay if the menu was open to let the transition finish, ensuring layout stabilizes
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80; // Standard offset for our sticky header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, wasMenuOpen ? 200 : 0);
  };

  const handleSuggestionClick = (product: Product) => {
    onSelectProduct(product);
    onSearch('');
    setIsSearchFocused(false);
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Categories', id: 'categories' },
    { name: 'Offers', id: 'offers' },
    { name: 'Best Sellers', id: 'products' },
    { name: 'Why Us', id: 'why-choose-us' },
    { name: 'EMI Plans', id: 'emi-calculator' },
    { name: 'Showroom', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header className="w-full z-50">
      {/* Top micro bar - Desktop only */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs py-2 px-6 border-b border-slate-800 font-sans">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${SHOWROOM_INFO.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Phone className="w-3.5 h-3.5 text-orange-400" />
              <span>{SHOWROOM_INFO.phone}</span>
            </a>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>Mon-Sat: {SHOWROOM_INFO.hours.weekdays} | Sun: {SHOWROOM_INFO.hours.sunday}</span>
            </div>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>Shastri Circle, Kundapura</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${SHOWROOM_INFO.email}`} className="flex items-center gap-1.5 hover:text-orange-400 transition-colors">
              <Mail className="w-3.5 h-3.5 text-orange-400" />
              <span>{SHOWROOM_INFO.email}</span>
            </a>
            <span className="text-slate-600">|</span>
            <span className="text-sky-400 font-semibold uppercase tracking-wider text-[10px]">Authorized Showroom</span>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <nav className={`w-full sticky top-0 transition-all duration-500 z-40 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-100/50 py-3 border-b border-slate-200/50' 
          : 'bg-white py-5 border-b border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center gap-4">
          
          {/* Logo with high-end premium detailing */}
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-600 via-sky-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-sky-500/20 group-hover:rotate-6 group-hover:scale-105 transition-all duration-300">
              JD
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors font-display">
                JDStore
              </span>
              <span className="text-[9px] tracking-widest font-extrabold text-orange-500 uppercase -mt-1.5 font-sans">
                Electronics & Home
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links with luxurious premium line animation */}
          <div className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-[13px] font-bold text-slate-600 hover:text-sky-600 tracking-wide transition-colors py-1.5 relative group font-sans"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[3px] rounded-full bg-gradient-to-r from-sky-500 to-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Search bar & Live inquiries */}
          <div className="flex items-center gap-3 grow max-w-md justify-end xl:grow-0">
            {/* Desktop Search bar */}
            <div className="relative hidden md:block w-64 lg:w-80 group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands..."
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  className="w-full pl-10 pr-12 py-2.5 text-xs font-semibold rounded-2xl bg-slate-100/70 border border-slate-200/80 text-slate-800 placeholder-slate-400/80 focus:outline-none focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 focus:bg-white shadow-inner transition-all duration-300"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-sky-500" />
                {searchQuery && (
                  <button 
                    onClick={() => onSearch('')} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500 text-[10px] font-extrabold uppercase tracking-wider"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Suggestions dropdown */}
              <AnimatePresence>
                {isSearchFocused && suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 max-h-80 overflow-y-auto"
                  >
                    <div className="p-2 border-b border-slate-50 bg-slate-50/50 text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3.5">
                      Suggested Showcase Items
                    </div>
                    {suggestions.map((product) => (
                      <button
                        key={product.id}
                        onMouseDown={() => handleSuggestionClick(product)}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 flex items-center gap-3 transition-colors group"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-100 shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="overflow-hidden">
                          <p className="text-xs font-semibold text-slate-800 truncate group-hover:text-sky-600 transition-colors">
                            {product.name}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5">
                            {product.brand} • <span className="text-orange-500 font-semibold">₹{product.startingPrice.toLocaleString('en-IN')}</span>
                          </p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Inquiry Call on WhatsApp */}
            <a
              href={`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=Hi%20JDStore,%20I'm%20interested%20in%20viewing%20your%20product%20catalog%20and%20learning%20more%20about%20exclusive%20in-store%20deals.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-white/20" />
              <span>Inquire Now</span>
            </a>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 text-slate-700 hover:text-sky-600 rounded-lg hover:bg-slate-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              {/* Mobile Search input */}
              <div className="px-4 py-3 border-b border-slate-50">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search showcase items..."
                    value={searchQuery}
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-full bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                
                {/* Mobile Suggestions */}
                {searchQuery && suggestions.length > 0 && (
                  <div className="mt-2 bg-slate-50 rounded-xl p-1.5 space-y-1">
                    {suggestions.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          handleSuggestionClick(p);
                        }}
                        className="w-full text-left px-2 py-1.5 hover:bg-white rounded-lg flex items-center gap-2"
                      >
                        <span className="text-[11px] font-medium text-slate-700 truncate block">{p.name}</span>
                        <span className="text-[10px] text-orange-500 font-semibold shrink-0">₹{p.startingPrice.toLocaleString('en-IN')}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col px-4 py-2 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-sm font-semibold text-slate-700 hover:text-sky-600 hover:bg-slate-50 py-2.5 px-3 rounded-xl transition-all"
                  >
                    {link.name}
                  </a>
                ))}
                
                <div className="pt-4 pb-6 flex flex-col gap-3 px-3">
                  <div className="flex flex-col gap-1 text-xs text-slate-500 border-t border-slate-50 pt-4">
                    <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {SHOWROOM_INFO.phone}</p>
                    <p className="flex items-center gap-1.5 mt-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> Shastri Circle, Kundapura</p>
                  </div>
                  
                  <a
                    href={`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=Hi%20JDStore,%20I'm%20interested%20in%20viewing%20your%20product%20catalog.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-bold"
                  >
                    <MessageSquare className="w-4 h-4 fill-white/20" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
