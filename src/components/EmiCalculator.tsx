import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { EMI_PARTNERS, SHOWROOM_INFO } from '../data';
import { Calculator, Percent, Sparkles, AlertCircle, CheckCircle, MessageSquare } from 'lucide-react';

export default function EmiCalculator() {
  const [purchaseAmount, setPurchaseAmount] = useState<number>(65000);
  const [downPayment, setDownPayment] = useState<number>(15000);
  const [tenure, setTenure] = useState<number>(12); // months
  const [selectedPartner, setSelectedPartner] = useState<string>("Bajaj Finserv");
  
  // Computed values
  const [monthlyEmi, setMonthlyEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  // Interest rate mapping: Bajaj is 0%, others have small rates or processing fees
  const interestRates: Record<string, number> = {
    "Bajaj Finserv": 0, // 0% Interest Promo
    "HDFC Bank": 12, // 12% p.a.
    "TVS Credit": 14, // 14% p.a.
    "IDFC First Bank": 11, // 11% p.a.
    "State Bank of India": 13 // 13% p.a.
  };

  useEffect(() => {
    const principal = Math.max(0, purchaseAmount - downPayment);
    const ratePerMonth = (interestRates[selectedPartner] || 0) / 12 / 100;
    
    if (principal === 0) {
      setMonthlyEmi(0);
      setTotalInterest(0);
      setTotalPayment(0);
      return;
    }

    if (ratePerMonth === 0) {
      // No Cost EMI
      const emi = principal / tenure;
      setMonthlyEmi(Math.round(emi));
      setTotalInterest(0);
      setTotalPayment(principal + downPayment);
    } else {
      // Standard EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
      const compound = Math.pow(1 + ratePerMonth, tenure);
      const emi = (principal * ratePerMonth * compound) / (compound - 1);
      const totalPayable = (emi * tenure) + downPayment;
      const interest = totalPayable - purchaseAmount;

      setMonthlyEmi(Math.round(emi));
      setTotalInterest(Math.round(interest));
      setTotalPayment(Math.round(totalPayable));
    }
  }, [purchaseAmount, downPayment, tenure, selectedPartner]);

  // Adjust downpayment ceiling if purchase amount changes
  useEffect(() => {
    if (downPayment >= purchaseAmount) {
      setDownPayment(Math.round(purchaseAmount * 0.25));
    }
  }, [purchaseAmount]);

  const handleWhatsAppEmiQuery = () => {
    const text = `Hi JDStore, I computed an EMI plan using your online calculator! I'm interested in buying an appliance with a total cost of ₹${purchaseAmount.toLocaleString('en-IN')}, a downpayment of ₹${downPayment.toLocaleString('en-IN')}, choosing a ${tenure}-month tenure through "${selectedPartner}". Can we process this in-store?`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919845012345?text=${encodedText}`, '_blank');
  };

  return (
    <section id="emi-calculator" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-extrabold text-[10px] tracking-wider uppercase bg-orange-50 px-3 py-1.5 rounded-full inline-block">
            Easy Financing Options
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display tracking-tight">
            Instant Finance & Interactive EMI Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            Estimate your payment plans instantly. Our store has active partnerships with India's leading consumer durable finance providers, offering 0% downpayment schemes.
          </p>
        </div>

        {/* Content Box Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Left Column: Interactive Calculator Box */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-xl flex flex-col space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900 font-display">Consumer Durable EMI Planner</h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Simulate offline processing estimates instantly</p>
              </div>
            </div>

            {/* Input Slider 1: Purchase Value */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Product/Showroom Purchase Value</span>
                <span className="text-sky-600 text-sm font-black">₹{purchaseAmount.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="300000"
                step="5000"
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>₹10,000</span>
                <span>₹1,50,000</span>
                <span>₹3,00,000</span>
              </div>
            </div>

            {/* Input Slider 2: Down Payment */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Custom Down Payment (Self Funded)</span>
                <span className="text-orange-500 text-sm font-black">₹{downPayment.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="0"
                max={Math.round(purchaseAmount * 0.9)}
                step="2000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>₹0 (Zero Down Payment*)</span>
                <span>Max: ₹{Math.round(purchaseAmount * 0.9).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Selector Grid: Partner and Tenure */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Partner Select */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-700 block">Select Finance Partner</label>
                <select
                  value={selectedPartner}
                  onChange={(e) => setSelectedPartner(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                >
                  {EMI_PARTNERS.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} ({interestRates[p.name] === 0 ? '0% Interest' : `${interestRates[p.name]}% Interest`})
                    </option>
                  ))}
                </select>
              </div>

              {/* Tenure Select */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-slate-700 block">Repayment Duration (Tenure)</label>
                <select
                  value={tenure}
                  onChange={(e) => setDownPayment(0) || setTenure(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                >
                  <option value={3}>3 Months</option>
                  <option value={6}>6 Months</option>
                  <option value={9}>9 Months</option>
                  <option value={12}>12 Months</option>
                  <option value={18}>18 Months</option>
                  <option value={24}>24 Months</option>
                </select>
              </div>

            </div>

            {/* Alert banner detail on Bajaj Promo */}
            {selectedPartner === 'Bajaj Finserv' && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-3 text-emerald-800 text-xs font-medium">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 fill-emerald-50" />
                <div>
                  <p className="font-extrabold text-emerald-900">Active Promo: 0% Interest No-Cost Scheme</p>
                  <p className="text-[11px] text-emerald-700 mt-0.5 font-sans">
                    Bajaj Finserv currently provides zero-interest financing on appliances. You only pay nominal one-time file charges. No extra markup interest loaded!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Calculation Summary Sheet */}
          <div className="lg:col-span-5 flex flex-col space-y-6 h-full">
            
            {/* Calculation Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between grow">
              
              <div className="space-y-5">
                <h3 className="text-sm font-extrabold tracking-wider text-slate-400 uppercase font-display">Estimate Summary</h3>
                
                {/* Large Monthly EMI Display */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                  <span className="text-[11px] text-slate-300 font-bold uppercase tracking-widest block mb-1">Estimated Monthly Payment</span>
                  <span className="text-3xl sm:text-4xl font-black text-sky-400 font-mono">
                    ₹{monthlyEmi.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1 font-sans">For {tenure} Months via {selectedPartner}</span>
                </div>

                {/* Computational breakdowns */}
                <div className="space-y-3.5 pt-4 text-xs font-medium border-t border-white/5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Purchase Value:</span>
                    <span className="font-bold text-slate-200">₹{purchaseAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Showroom Down Payment:</span>
                    <span className="font-bold text-orange-400">₹{downPayment.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Financed Loan Amount:</span>
                    <span className="font-bold text-slate-200">₹{Math.max(0, purchaseAmount - downPayment).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Interest Charges ({interestRates[selectedPartner]}% p.a.):</span>
                    <span className={`font-bold ${totalInterest === 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {totalInterest === 0 ? 'FREE (0% Interest)' : `+ ₹${totalInterest.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3.5 border-t border-white/10 text-sm font-bold">
                    <span className="text-slate-300">Total repayment payout:</span>
                    <span className="text-sky-300 font-mono text-base">₹{totalPayment.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Call to action triggers */}
              <div className="pt-6 space-y-3">
                <button
                  onClick={handleWhatsAppEmiQuery}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white/10" />
                  <span>Pre-approve on WhatsApp</span>
                </button>
                <div className="flex items-start gap-1.5 justify-center text-[10px] text-slate-400 font-sans px-4 text-center">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                  <span>*Note: Estimates are indicative. Exact processing and documentation charges vary per applicant profiles.</span>
                </div>
              </div>

            </div>

            {/* List of Partner Logos acts as Trust block */}
            <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-xs text-left">
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3.5">Documents required in-store:</p>
              <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-600 font-bold font-sans">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Aadhaar Card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>PAN Card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Bank Passbook Scan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Active Registered Mobile</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
