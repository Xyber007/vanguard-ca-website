import React, { useState } from 'react';
import { Sparkles, FileSpreadsheet, ShieldAlert, BadgeDollarSign, Compass, Scale, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'compliance', name: 'Audit & GST' },
    { id: 'advisory', name: 'Tax & CFO' },
    { id: 'finance', name: 'Startup & Valuation' },
  ];

  const treatments = [
    {
      id: 1,
      category: 'compliance',
      title: 'Statutory & Tax Audits',
      description: 'Independent statutory audits, tax audits, and internal controls reviews mapped to ensure compliance and clean financial sheets.',
      icon: ShieldCheck,
      priceEstimate: 'Corporate Audits',
      timeframe: 'Annual/Quarterly',
      features: ['Statutory CARO Audit', 'Internal control assessments', 'Tax compliance audits']
    },
    {
      id: 2,
      category: 'advisory',
      title: 'Strategic Tax Optimization',
      description: 'Bespoke corporate and international tax planning, designed to legally minimize exposures and optimize capital efficiency.',
      icon: Scale,
      priceEstimate: 'Bespoke Mapping',
      timeframe: 'Ongoing Advisory',
      features: ['Transfer pricing study', 'Corporate tax filing', 'DTAA mapping advisory']
    },
    {
      id: 3,
      category: 'compliance',
      title: 'GST Representation & Filings',
      description: 'Comprehensive GST support, including monthly return filing, Input Tax Credit (ITC) optimization, and appellate representation.',
      icon: FileSpreadsheet,
      priceEstimate: 'Filing & Audits',
      timeframe: 'Monthly Support',
      features: ['GSTR-9/9C reconciliation', 'GST audit representation', 'Refund claim processing']
    },
    {
      id: 4,
      category: 'advisory',
      title: 'Virtual CFO Advisory',
      description: 'Board-level strategic finance guidance. We act as your fractional CFO, managing cash flows, budgeting, and scaling strategies.',
      icon: TrendingUp,
      priceEstimate: 'Retainer Plans',
      timeframe: 'Active Engagement',
      features: ['Cash flow forecasting', 'ERP system integration', 'MIS reporting setups']
    },
    {
      id: 5,
      category: 'finance',
      title: 'Startup Valuation & Due Diligence',
      description: 'Certified merchant banker valuation reports, venture funddue diligence, and legal structure advisory for capital raises.',
      icon: BadgeDollarSign,
      priceEstimate: 'Per-Round Pricing',
      timeframe: 'Project Mapped',
      features: ['DCF & relative valuations', 'Financial due diligence', 'Capital tables modeling']
    },
    {
      id: 6,
      category: 'finance',
      title: 'Corporate Restructure & M&A',
      description: 'Strategic advisory for corporate mergers, acquisitions, business spin-offs, and family trust holdings management.',
      icon: Compass,
      priceEstimate: 'Structure Conservative',
      timeframe: 'Strategic Deals',
      features: ['M&A deal structuring', 'Holding company setups', 'Succession planning']
    }
  ];

  const filteredTreatments = activeCategory === 'all'
    ? treatments
    : treatments.filter(t => t.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#FCFBFA] relative overflow-hidden">
      
      {/* Background graphic elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-300/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Advisory Portfolio
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Financial & Tax Services Mapped for <span className="italic font-light">Corporate Scale</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer relative ${
                activeCategory === cat.id
                  ? 'text-white'
                  : 'text-primary-900/60 hover:text-primary-900 border border-primary-900/10 hover:border-primary-900/20'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-primary-900 rounded-full -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Treatments Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment) => {
              const IconComponent = treatment.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  key={treatment.id}
                  className="group bg-white border border-luxury-200/50 shadow-sm rounded-3xl p-8 hover:shadow-xl hover:border-luxury-300 transition-all duration-500 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon Shield */}
                    <div className="w-12 h-12 rounded-2xl bg-luxury-100/60 text-luxury-600 flex items-center justify-center mb-6 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-500">
                      <IconComponent size={22} className="group-hover:rotate-6 transition-transform" />
                    </div>

                    {/* Content */}
                    <h3 className="font-serif text-lg font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors duration-300 mb-3">
                      {treatment.title}
                    </h3>
                    <p className="text-xs md:text-sm text-primary-800/70 font-light leading-relaxed mb-6">
                      {treatment.description}
                    </p>

                    {/* Micro Features list */}
                    <div className="space-y-2 mb-6">
                      {treatment.features.map((feat, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-luxury-400" />
                          <span className="text-[10px] uppercase tracking-wider text-primary-800/80 font-medium">
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footing detail */}
                  <div className="pt-4 border-t border-luxury-100 flex items-center justify-between text-[10px] tracking-widest uppercase font-semibold text-luxury-500">
                    <span>{treatment.timeframe}</span>
                    <span className="text-primary-900/60 group-hover:text-primary-900 transition-colors">
                      {treatment.priceEstimate}
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Floating Call to Action */}
        <div className="text-center mt-16">
          <p className="text-xs text-primary-800/60 font-light mb-4">
            Seeking custom financial structures or corporate dispute representations?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-luxury-600 hover:text-primary-900 transition-colors group"
          >
            <span>Book a diagnostic audit assessment</span>
            <span className="w-6 h-[1px] bg-luxury-500 group-hover:w-10 transition-all duration-300" />
          </a>
        </div>

      </div>
    </section>
  );
}
