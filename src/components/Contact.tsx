import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOWROOM_INFO } from '../data';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'all',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Trigger WhatsApp message generation
    const text = `Hi JDStore, I'm filling out the contact form on your showcase website!
    
- Name: ${formData.name}
- Phone: ${formData.phone}
- Main Interest: ${formData.interest.toUpperCase()}
- Message: ${formData.message || 'None'}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${SHOWROOM_INFO.whatsapp.replace('+', '')}?text=${encodedText}`, '_blank');
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', interest: 'all', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-600 font-extrabold text-[10px] tracking-wider uppercase bg-sky-50 px-3 py-1.5 rounded-full inline-block">
            Showroom Location
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Visit JDStore Today
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            Located conveniently on National Highway 66 in Kundapura. Drop in to view active displays, discuss EMI configurations, and get exclusive package discounts.
          </p>
        </div>

        {/* Content grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          
          {/* Left Column: Details & Google Map */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Contact details cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Address card */}
              <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50 flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showroom Location</h4>
                  <p className="text-xs font-bold text-slate-900 mt-1 font-display">{SHOWROOM_INFO.name}</p>
                  <p className="text-xs text-slate-600 font-sans mt-0.5 leading-relaxed">
                    {SHOWROOM_INFO.address}
                  </p>
                  <p className="text-[10px] text-orange-500 font-bold mt-1">Landmark: {SHOWROOM_INFO.landmark}</p>
                </div>
              </div>

              {/* Timings card */}
              <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50 flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Business Timings</h4>
                  <p className="text-xs font-bold text-slate-900 mt-1 font-sans">Mon - Sat: {SHOWROOM_INFO.hours.weekdays}</p>
                  <p className="text-xs font-bold text-slate-900 mt-1 font-sans">Sunday: {SHOWROOM_INFO.hours.sunday}</p>
                  <p className="text-[10px] text-emerald-600 font-extrabold mt-2 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>Showroom Open Today</span>
                  </p>
                </div>
              </div>

              {/* Call support card */}
              <a 
                href={`tel:${SHOWROOM_INFO.phone.replace(/\s+/g, '')}`}
                className="p-5 border border-slate-100 hover:border-sky-300 rounded-2xl bg-slate-50/50 flex items-start gap-4 transition-all hover:bg-white"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone Support</h4>
                  <p className="text-sm font-black text-slate-900 mt-1 font-mono">{SHOWROOM_INFO.phone}</p>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Click to make a direct call</p>
                </div>
              </a>

              {/* Email support card */}
              <a 
                href={`mailto:${SHOWROOM_INFO.email}`}
                className="p-5 border border-slate-100 hover:border-orange-300 rounded-2xl bg-slate-50/50 flex items-start gap-4 transition-all hover:bg-white"
              >
                <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</h4>
                  <p className="text-xs font-bold text-slate-900 mt-1.5 font-sans break-all">{SHOWROOM_INFO.email}</p>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Send a direct digital letter</p>
                </div>
              </a>

            </div>

            {/* Embedded Google Map */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/60 shadow-md h-72 w-full shrink-0">
              <iframe
                title="Google Maps representation of Shastri Circle, Kundapura"
                src={SHOWROOM_INFO.googleMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Dynamic Inquiry Form */}
          <div className="lg:col-span-5 bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                  <MessageSquare className="w-5 h-5 fill-orange-50" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 font-display">Showroom Consultation Inquiry</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Submit details to draft custom WhatsApp quotes</p>
                </div>
              </div>

              {/* Form elements */}
              <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                
                {/* Full Name */}
                <div className="space-y-1 text-left">
                  <label htmlFor="name" className="text-xs font-bold text-slate-700 block">Your Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                {/* Mobile Phone */}
                <div className="space-y-1 text-left">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 block">Mobile Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="Enter your 10-digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                {/* Product Interest Select */}
                <div className="space-y-1 text-left">
                  <label htmlFor="interest" className="text-xs font-bold text-slate-700 block">Product Interest Focus</label>
                  <select
                    id="interest"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  >
                    <option value="all">Multiple / Full House Setup</option>
                    <option value="televisions">Smart TVs</option>
                    <option value="refrigerators">Refrigerators</option>
                    <option value="washing-machines">Washing Machines</option>
                    <option value="air-conditioners">Air Conditioners</option>
                    <option value="smartphones">Smartphones / Mobile</option>
                    <option value="kitchen-appliances">Kitchen Appliances</option>
                    <option value="furniture">Premium Wood Furniture</option>
                  </select>
                </div>

                {/* Short Message Textarea */}
                <div className="space-y-1 text-left">
                  <label htmlFor="message" className="text-xs font-bold text-slate-700 block">Inquiry Message</label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="E.g. What is the final price for LG Side-by-Side refrigerators?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Draft & Send WhatsApp Request</span>
                </button>
              </form>
            </div>

            {/* Success message banner */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-4 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-2.5 text-emerald-800 text-xs font-medium"
                >
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-extrabold text-emerald-900">WhatsApp Query Drafted!</p>
                    <p className="text-[10px] text-emerald-700 mt-0.5">
                      Your query has been draft-packaged and forwarded directly to our business chat window. We'll assist you immediately.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
