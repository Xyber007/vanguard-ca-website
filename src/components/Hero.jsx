import React from 'react';
import { Calendar, ArrowRight, Star, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    },
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-[#FCFBFA] overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f6f4ed] -z-10" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-luxury-200/20 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Content Block */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Trust Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-luxury-100 border border-luxury-300/40 w-fit mb-6"
          >
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={11} fill="currentColor" className="stroke-none" />)}
            </div>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-primary-800">
              Pune's Leading Advisory Firm
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2 
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-primary-950 font-normal leading-[1.1] mb-6"
          >
            Bespoke Tax Structure. <br />
            <span className="italic font-light text-luxury-500">Institutional Trust</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-sm md:text-base leading-relaxed text-primary-800/80 max-w-lg mb-8 font-light"
          >
            Empowering corporate growth, scaling compliance integrity, and optimizing tax exposures with advanced cloud accounting integrations. Based in Baner, Pune.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
          >
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-primary-900 hover:bg-primary-800 text-luxury-100 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-xl shadow-primary-950/10 group"
            >
              <span>Schedule Consultation</span>
              <Calendar size={13} className="text-luxury-400 group-hover:text-white transition-colors" />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 hover:bg-luxury-100 text-primary-900 border border-primary-900/10 px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 group"
            >
              <span>Explore Services</span>
              <ArrowRight size={13} className="text-luxury-500 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Core Highlights */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-luxury-200/50"
          >
            <div>
              <h3 className="font-serif text-2xl font-semibold text-primary-900">15+</h3>
              <p className="text-[10px] tracking-wider uppercase text-luxury-500 mt-1">Years of Heritage</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-primary-900">500+</h3>
              <p className="text-[10px] tracking-wider uppercase text-luxury-500 mt-1">Corporate Clients</p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-primary-900">100%</h3>
              <p className="text-[10px] tracking-wider uppercase text-luxury-500 mt-1">Audit Compliance</p>
            </div>
          </motion.div>

        </motion.div>

        {/* Hero Visual Block */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          {/* Main Rounded Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-sm aspect-[4/5] rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
              alt="Vanguard Corporate Offices Pune" 
              className="w-full h-full object-cover image-zoom-hover"
            />
          </motion.div>

          {/* Overlapping Floating Card 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-6 -left-4 sm:-left-8 bg-glass border border-luxury-200/50 shadow-xl px-5 py-4 rounded-2xl flex items-center gap-4 z-20 max-w-[220px]"
          >
            <div className="w-10 h-10 rounded-full bg-luxury-100 flex items-center justify-center text-luxury-600 shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-[11px] tracking-widest uppercase font-bold text-primary-900 leading-tight">ICAI Registered</h4>
              <p className="text-[9px] text-primary-800/60 mt-1 font-light leading-snug">Strict adherence to professional code of ethics.</p>
            </div>
          </motion.div>

          {/* Overlapping Floating Card 2 */}
          <motion.div 
            initial={{ opacity: 0, x: 30, y: -40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute top-10 -right-4 sm:-right-8 bg-glass-dark text-luxury-50 border border-luxury-800/30 shadow-xl px-5 py-4 rounded-2xl flex items-center gap-4 z-20 max-w-[200px]"
          >
            <div className="w-10 h-10 rounded-full bg-luxury-950 flex items-center justify-center text-luxury-400 shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <h4 className="text-[11px] tracking-widest uppercase font-bold text-luxury-200 leading-tight">Baner Road</h4>
              <p className="text-[9px] text-luxury-400/60 mt-1 font-light leading-snug">Prime business district location, Pune.</p>
            </div>
          </motion.div>

          {/* Geometric Accent Ring */}
          <div className="absolute inset-0 border-[1.5px] border-dashed border-luxury-400/30 rounded-full scale-105 pointer-events-none -z-10 animate-pulse-subtle" />
        </div>

      </div>
    </section>
  );
}
