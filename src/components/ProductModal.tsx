import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { X, ShieldCheck, HeartHandshake, Check, MessageSquare, Award, Clock } from 'lucide-react';
import { SHOWROOM_INFO } from '../data';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');
  const [selectedMonths, setSelectedMonths] = useState<number>(12);

  // Close on Escape keypress
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  // Calculate percentage savings
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.startingPrice) / product.originalPrice) * 100)
    : 0;

  // Monthly EMI for selected months (No interest for Bajaj/showroom)
  const calculatedEmi = product.emiAvailable
    ? Math.round(product.startingPrice / selectedMonths)
    : 0;

  const handleWhatsAppOrder = () => {
    const text = `Hi Janani Enterprises, I'm visiting your online showcase and would like to inquire about the availability, purchase process, and active showroom offers for:
    
- Product: ${product.name}
- Brand: ${product.brand}
- Category: ${product.category.toUpperCase()}
- Showcase Price: ₹${product.startingPrice.toLocaleString('en-IN')}
${product.emiAvailable ? `- Interest EMI option: ${selectedMonths} months at ~₹${calculatedEmi.toLocaleString('en-IN')}/mo` : ''}

Please let me know if this is in stock and when I can visit the Kundapura store to view a live demonstration!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, type: 'spring', damping: 25 }}
          className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 flex flex-col justify-between text-left"
        >
          
          {/* Header Bar */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Showcase Details Sheet</span>
            </div>
            
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors border border-slate-200/60 bg-white"
              aria-label="Close sheet"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Modal Grid content */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 overflow-y-auto">
            
            {/* Left Image column */}
            <div className="md:col-span-5 flex flex-col space-y-4">
              <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-100 border border-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Save offer badge overlay */}
                {discountPercent > 0 && (
                  <span className="absolute top-4 left-4 bg-sky-600 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-lg shadow-md">
                    SAVE {discountPercent}%
                  </span>
                )}
              </div>

              {/* Trust badges */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <Award className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                  <span>Authorized dealer with direct warranty</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <Clock className="w-4.5 h-4.5 text-orange-500 shrink-0" />
                  <span>Free doorstep local delivery (24 hrs)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 font-bold">
                  <HeartHandshake className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <span>Hassle-free demo and installation</span>
                </div>
              </div>
            </div>

            {/* Right Information Column */}
            <div className="md:col-span-7 flex flex-col space-y-5">
              
              {/* Product header info */}
              <div>
                <span className="text-sky-600 font-extrabold text-[10px] tracking-wider uppercase bg-sky-50 px-2.5 py-1 rounded-md">{product.brand}</span>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-2 leading-snug font-display">
                  {product.name}
                </h2>
              </div>

              {/* Price Row block */}
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xl sm:text-2xl font-black text-slate-950">
                    ₹{product.startingPrice.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs sm:text-sm text-slate-400 line-through font-medium">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <span className="text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg">
                    You save ₹{(product.originalPrice - product.startingPrice).toLocaleString('en-IN')}!
                  </span>
                )}
              </div>

              {/* Spec/Features tabs selector */}
              <div className="flex border-b border-slate-100">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 text-xs font-bold transition-all relative ${
                    activeTab === 'specs' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Technical Specifications
                  {activeTab === 'specs' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600"></span>}
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`pb-2.5 ml-6 text-xs font-bold transition-all relative ${
                    activeTab === 'features' ? 'text-sky-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Key Product Highlights
                  {activeTab === 'features' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-600"></span>}
                </button>
              </div>

              {/* Tab Sheets content */}
              <div className="min-h-48">
                {activeTab === 'specs' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key} className="border-b border-slate-50 pb-2 flex flex-col text-left">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{key}</span>
                        <span className="text-xs font-bold text-slate-800 mt-0.5 font-sans">{val}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-3 text-xs text-slate-600 font-medium text-left">
                    {product.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-md bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="leading-relaxed font-sans">{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Dynamic EMI mini tenure planner */}
              {product.emiAvailable && (
                <div className="bg-gradient-to-r from-sky-50/50 to-orange-50/30 border border-slate-100 p-4.5 rounded-2xl flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No Cost EMI Schedule</span>
                    <span className="text-emerald-600 text-xs font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md">0% Interest available*</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[6, 9, 12, 18].map((m) => (
                      <button
                        key={m}
                        onClick={() => setSelectedMonths(m)}
                        className={`py-2 rounded-xl text-center text-xs font-bold border transition-all ${
                          selectedMonths === m
                            ? 'bg-white border-sky-500 ring-2 ring-sky-500/15 text-sky-700'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {m} Mo
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-xs font-medium pt-1">
                    <span className="text-slate-500">Monthly Showroom EMI:</span>
                    <span className="font-mono font-black text-sky-600">
                      ₹{calculatedEmi.toLocaleString('en-IN')} / month
                    </span>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Action Footer Bar */}
          <div className="p-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-50">
            <div className="flex items-start gap-1.5 text-[10px] text-slate-400 font-sans text-left max-w-md">
              <ShieldCheck className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
              <span>*Note: Prices represent starting catalog showroom concept. Exact discounts can be finalized on-site near Shastri Circle, Kundapura.</span>
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold bg-white w-full sm:w-auto text-center"
              >
                Close Sheet
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-md text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition-all w-full sm:w-auto text-center"
              >
                <MessageSquare className="w-4 h-4 fill-white/10" />
                <span>Order/Book on WhatsApp</span>
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
