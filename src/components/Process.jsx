import React from 'react';
import { CalendarRange, Layers, ClipboardCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Financial Diagnostic & Gap Audit',
      description: 'We run a comprehensive audit of your historical filings, entity structures, and transaction systems to identify compliance gaps and tax leakage areas.',
      icon: CalendarRange
    },
    {
      step: '02',
      title: 'Custom Tax & Structure Mapping',
      description: 'Our senior partners formulate a customized tax optimization roadmap, mapping entity restructures and Input Tax Credit (ITC) reconciliation strategies.',
      icon: Layers
    },
    {
      step: '03',
      title: 'Digital Systems Integration',
      description: 'We connect cloud accounting software into your operations, automating monthly GST matches, payroll filings, and inventory ledger reconciliations.',
      icon: ClipboardCheck
    },
    {
      step: '04',
      title: 'Continuous Compliance & CFO Advisory',
      description: 'Our team delivers monthly compliance checklists, board-level MIS reports, and strategic growth oversight to fuel business expansions.',
      icon: Sparkles
    }
  ];

  return (
    <section className="py-24 bg-[#f6f4ed] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Advisory Process
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            The Advisory Journey: <span className="italic font-light">Bespoke Step-by-Step</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Timeline Steps wrapper */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-[33px] md:left-1/2 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-luxury-300 via-luxury-400 to-luxury-300 hidden md:block" />

          {/* Steps List */}
          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline central dot */}
                  <div className="absolute left-[33px] md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-luxury-100 border-2 border-luxury-500 flex items-center justify-center z-10 hidden md:flex shadow-md">
                    <div className="w-2 h-2 rounded-full bg-primary-900" />
                  </div>

                  {/* Empty spacer block */}
                  <div className="w-full md:w-[45%] hidden md:block" />

                  {/* Card Block */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-[45%] bg-white border border-luxury-200/50 shadow-sm rounded-3xl p-8 hover:shadow-xl hover:border-luxury-300 transition-all duration-500 relative overflow-hidden group"
                  >
                    {/* Big Serif Step Counter */}
                    <div className="absolute right-6 top-4 font-serif text-5xl font-extralight text-luxury-200 select-none group-hover:text-luxury-300 transition-colors">
                      {step.step}
                    </div>

                    {/* Step Icon */}
                    <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center mb-6 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-500">
                      <Icon size={18} />
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-primary-950 mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-xs md:text-sm text-primary-800/70 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
