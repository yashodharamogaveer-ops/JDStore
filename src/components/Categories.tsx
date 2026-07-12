import { Tv, Snowflake, Waves, Wind, Smartphone, ChefHat, Armchair, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data';
import { Category } from '../types';

interface CategoriesProps {
  onSelectCategory: (categoryId: string) => void;
  activeCategory: string;
}

const iconMap: Record<string, any> = {
  Tv,
  Snowflake,
  Waves,
  Wind,
  Smartphone,
  ChefHat,
  Armchair
};

export default function Categories({ onSelectCategory, activeCategory }: CategoriesProps) {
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

  const handleCategoryClick = (id: string) => {
    onSelectCategory(id);
    // Smooth scroll to product grid
    setTimeout(() => scrollToSection('products'), 100);
  };

  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-orange-500 font-extrabold text-[10px] tracking-wider uppercase bg-orange-50 px-3 py-1.5 rounded-full inline-block">
            Showroom Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Explore Our Wide Range of Products
          </h2>
          <p className="text-sm text-slate-600 mt-2 font-sans">
            Choose from premium international brands and find the perfect appliances and electronics tailored for your coastal Karnataka home.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => {
            const IconComponent = iconMap[category.iconName] || Tv;
            const isActive = activeCategory === category.id;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                onClick={() => handleCategoryClick(category.id)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-slate-50 border transition-all duration-300 flex flex-col justify-between ${
                  isActive 
                    ? 'border-sky-500 ring-2 ring-sky-500/15 bg-sky-50/20' 
                    : 'border-slate-100 hover:border-slate-200 hover:shadow-lg'
                }`}
              >
                {/* Visual Backdrop */}
                <div className="relative h-44 overflow-hidden bg-slate-200">
                  <img
                    src={category.image}
                    alt={`${category.name} showroom stock`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent"></div>
                  
                  {/* Category icon overlay */}
                  <div className="absolute top-4 left-4 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-sm flex items-center justify-center text-slate-800 shadow-sm transition-transform group-hover:scale-110 duration-300">
                    <IconComponent className="w-4.5 h-4.5 text-sky-600" />
                  </div>

                  {/* Item counter badge */}
                  <div className="absolute bottom-3.5 left-4 text-white">
                    <p className="text-xs font-bold text-sky-300 uppercase tracking-wider">{category.itemCount}</p>
                  </div>
                </div>

                {/* Card Info content */}
                <div className="p-5 text-left flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-sans line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-100/80 flex items-center justify-between text-xs font-bold text-sky-600 group-hover:text-orange-500 transition-colors">
                    <span>View Showcase Collection</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
