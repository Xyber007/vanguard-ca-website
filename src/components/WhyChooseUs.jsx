import React from 'react';
import { ShieldCheck, Compass, HeartPulse, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const pillars = [
    {
      title: 'Certified Regulatory Accuracy',
      description: 'We adhere strictly to CARO standards, Ind-AS, and statutory tax parameters, implementing exhaustive multi-tier review cycles to deliver zero-error audit filings.',
      icon: ShieldCheck,
      highlight: 'Zero audit penalties. 100% compliance.'
    },
    {
      title: 'Cloud Systems Integration',
      description: 'We integrate advanced ERP and cloud platforms (SAP, Tally Prime, Zoho) into your accounting flow, mapping corporate cash flows and reconciliation metrics in real-time.',
      icon: Compass,
      highlight: 'Automated ledgers. Live MIS reporting.'
    },
    {
      title: 'Bespoke Corporate Tax Planning',
      description: 'Our specialists structure proactive corporate tax advisory models, legally protecting corporate earnings and optimizing cross-border transfer pricing mappings.',
      icon: HeartPulse,
      highlight: 'Proactive optimization. Legal tax protection.'
    },
    {
      title: 'Structured Wealth & Estate Security',
      description: 'We formulate family trust holdings and succession planning matrices to protect private asset portfolios for corporate founders and high-net-worth clients.',
      icon: Award,
      highlight: 'Multi-generational estate protection.'
    }
  ];

  return (
    <section className="py-24 bg-[#FCFBFA] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Advisory Philosophy
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Protecting Capital and Scaling Corporate <span className="italic font-light">Compliance Integrity</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                key={index}
                className="flex gap-6 group"
              >
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-luxury-100/50 border border-luxury-300/30 text-luxury-600 flex items-center justify-center shrink-0 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-500 shadow-sm">
                  <Icon size={24} className="group-hover:scale-110 transition-transform duration-500" />
                </div>

                {/* Content */}
                <div className="flex flex-col">
                  <h3 className="font-serif text-lg font-semibold text-primary-950 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs md:text-sm text-primary-800/70 font-light leading-relaxed mb-3">
                    {pillar.description}
                  </p>
                  
                  {/* Highlights tag */}
                  <span className="text-[10px] tracking-wider uppercase font-semibold text-luxury-600 block mt-auto">
                    {pillar.highlight}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Central visual statement banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-8 md:p-12 rounded-[2.5rem] bg-primary-950 text-luxury-50 border border-luxury-900 max-w-4xl mx-auto relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-luxury-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-md text-center md:text-left">
            <h3 className="font-serif text-xl md:text-2xl text-luxury-100 font-normal leading-snug mb-3">
              Experience the Vanguard Standard
            </h3>
            <p className="text-[11px] md:text-xs text-luxury-400 font-light leading-relaxed">
              We invite you to schedule a consultation with our senior advisory team to audit your current business entity structures and tax frameworks.
            </p>
          </div>

          <a
            href="#contact"
            className="shrink-0 bg-luxury-500 hover:bg-luxury-600 text-primary-950 px-8 py-3.5 rounded-full text-[10px] tracking-widest uppercase font-bold transition-all duration-300 shadow-xl shadow-luxury-500/10"
          >
            Request Structuring Consult
          </a>
        </motion.div>

      </div>
    </section>
  );
}
