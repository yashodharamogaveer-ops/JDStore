import { ShieldCheck, Tag, Percent, Award, Truck, Wrench, HeartHandshake, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';

const iconMap: Record<string, any> = {
  ShieldCheck,
  Tag,
  Percent,
  Award,
  Truck,
  Wrench,
  HeartHandshake,
  HelpCircle
};

export default function WhyChooseUs() {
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
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 15 } }
  };

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-600 font-extrabold text-[10px] tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
            Our Business Values
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Why Kundapura Chooses JDStore
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            Since our inception near Shastri Circle, we have built a legacy of trust and exceptional service. Here is how we guarantee peace of mind with every purchase.
          </p>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {WHY_CHOOSE_US.map((card) => {
            const IconComponent = iconMap[card.iconName] || ShieldCheck;

            return (
              <motion.div
                key={card.title}
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group p-6 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col items-start text-left"
              >
                {/* Icon Container */}
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-sky-50 to-sky-100/50 group-hover:from-sky-600 group-hover:to-sky-500 text-sky-600 group-hover:text-white flex items-center justify-center shadow-xs transition-all duration-300 mb-5">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Content */}
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed font-sans font-medium">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Local trust statement banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 bg-gradient-to-r from-sky-600 to-sky-700 rounded-2xl p-6 md:p-8 text-white text-left shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <h4 className="text-base sm:text-lg font-bold font-display">Need a customized quotation for your household setup?</h4>
            <p className="text-xs sm:text-sm text-sky-100/80 mt-1 font-sans">
              Planning to purchase multiple products for a housewarming, marriage, or commercial setup? Connect with us for customized bulk discount packages and special local delivery benefits.
            </p>
          </div>
          <a
            href="https://wa.me/919845012345?text=Hi%20JDStore,%20I'm%20planning%20to%20purchase%20multiple%20home%20appliances%20for%20my%20home%20and%20would%20like%20to%20get%20a%20consolidated%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-white text-sky-700 hover:bg-orange-500 hover:text-white text-xs font-bold shrink-0 shadow-md transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-1.5"
          >
            <span>Get custom quote on WhatsApp</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
