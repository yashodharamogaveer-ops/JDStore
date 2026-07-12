import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES } from '../data';
import { Product } from '../types';
import { Star, ShieldCheck, Heart, Eye, MessageSquare, Search, Sparkles } from 'lucide-react';

interface BestSellersProps {
  onSelectProduct: (product: Product) => void;
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BestSellers({ 
  onSelectProduct, 
  activeCategory, 
  onSelectCategory,
  searchQuery,
  onSearchChange
}: BestSellersProps) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);

  // Combine category tabs filter and header/local search queries
  useEffect(() => {
    let result = PRODUCTS;

    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(result);
  }, [activeCategory, searchQuery]);

  const toggleFavorite = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const handleInquireProduct = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Hi Janani Enterprises, I'm interested in requesting availability, best pricing, and active showroom offers for the "${product.name}" (Brand: ${product.brand}). Please guide me!`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919845012345?text=${encodedText}`, '_blank');
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-xl">
            <span className="text-sky-600 font-extrabold text-[10px] tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
              Best Selling Showcase
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2.5 font-display tracking-tight">
              Top Customer Choices & Best Sellers
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-sans leading-relaxed">
              Explore our highest-rated electronic models and appliances on display. Click on any card to view detailed specifications, real-time EMI calculators, and warranty details.
            </p>
          </div>

          {/* Local Catalog Search Bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Filter catalog items..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs font-semibold rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all duration-300"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Categories Filter Tabs Pill Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none text-left">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 ${
              activeCategory === 'all'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/10'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
            }`}
          >
            All Products ({PRODUCTS.length})
          </button>
          
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter(p => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/10'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/50'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* No Products Found state */}
        {filteredProducts.length === 0 && (
          <div className="py-16 text-center max-w-md mx-auto bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-8">
            <p className="text-base font-bold text-slate-700">No showcase products found</p>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              Try adjusting your filters or search keywords to find other premium electronics in our Kundapura catalog.
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Dynamic Interactive Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              const discountPercent = product.originalPrice 
                ? Math.round(((product.originalPrice - product.startingPrice) / product.originalPrice) * 100)
                : 0;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200/60 hover:border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  
                  {/* Image and Badges */}
                  <div className="relative h-56 bg-slate-100 overflow-hidden shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                      <span className="bg-white/95 backdrop-blur-sm text-slate-800 font-extrabold text-[11px] px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md">
                        <Eye className="w-3.5 h-3.5 text-sky-600" />
                        <span>View Specifications</span>
                      </span>
                    </div>

                    {/* Best Seller or Discount Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.isBestSeller && (
                        <span className="bg-orange-500 text-white text-[9px] font-extrabold px-2.5 py-1.5 rounded-lg shadow-sm flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 fill-white/10" />
                          <span>BEST SELLER</span>
                        </span>
                      )}
                      {discountPercent > 0 && (
                        <span className="bg-sky-600 text-white text-[9px] font-extrabold px-2.5 py-1.5 rounded-lg shadow-sm">
                          {discountPercent}% OFF
                        </span>
                      )}
                    </div>

                    {/* Favorite Heart trigger */}
                    <button
                      onClick={(e) => toggleFavorite(product.id, e)}
                      className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-slate-600 hover:text-rose-500 transition-all hover:scale-105 z-10"
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`w-4 h-4 transition-colors ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Content Sheet */}
                  <div className="p-6 text-left flex-grow flex flex-col justify-between">
                    <div>
                      {/* Brand Label and Rating */}
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-sky-600 tracking-wide font-extrabold uppercase">{product.brand}</span>
                        <div className="flex items-center gap-1 bg-slate-50 border border-slate-100/50 px-2 py-0.5 rounded-lg">
                          <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                          <span className="text-[10px] font-bold text-slate-800">{product.rating}</span>
                        </div>
                      </div>

                      {/* Product Name Title */}
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mt-2 leading-snug group-hover:text-sky-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>

                      {/* Key features bullets snippets */}
                      <ul className="mt-3.5 space-y-1 text-[11px] text-slate-500 font-sans font-medium">
                        {product.features.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0"></span>
                            <span className="truncate">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price and Action triggers */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      
                      {/* Pricing block */}
                      <div className="flex items-baseline gap-2">
                        <span className="text-base sm:text-lg font-black text-slate-900">
                          ₹{product.startingPrice.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-400 line-through font-medium">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      {/* EMI badge */}
                      <div className="mt-1.5 flex items-center justify-between">
                        {product.emiAvailable ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50/80 px-2 py-0.5 rounded-lg border border-emerald-100/60">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>EMI Starts from ₹{product.minEmiAmount.toLocaleString('en-IN')}/mo*</span>
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-sans">*Cash discounts available</span>
                        )}
                      </div>

                      {/* Multi buttons */}
                      <div className="grid grid-cols-2 gap-2 mt-5">
                        <button
                          onClick={() => onSelectProduct(product)}
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-[11px] transition-colors bg-white hover:bg-slate-50 text-center"
                        >
                          View Details
                        </button>
                        <button
                          onClick={(e) => handleInquireProduct(product, e)}
                          className="px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 fill-white/10"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Buy/Inquire</span>
                        </button>
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
