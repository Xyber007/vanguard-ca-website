import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Vikram Malhotra',
      location: 'Hinjewadi, Pune',
      treatment: 'Corporate Audit & GST Reconciliation',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: "Vanguard restructured our corporate holdings and mapped our GST reconciliation workflow. The ₹1.2Cr Input Tax Credit (ITC) recovery they identified was a major cash flow boost. Their audit operations are incredibly thorough!"
    },
    {
      id: 2,
      name: 'Neha Kulkarni',
      location: 'Baner, Pune',
      treatment: 'Virtual CFO & Startup Valuation',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: "As a fast-growing SaaS startup, having Vanguard handle our Virtual CFO and ERP mappings was a game-changer. They built clean capital tables and prepared verified valuation metrics that helped us close our Series A round cleanly."
    },
    {
      id: 3,
      name: 'Sanjay Shah',
      location: 'Koregaon Park, Pune',
      treatment: 'Succession Planning & Family Trusts',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: "The wealth management and family trust structures set up by Vanguard gave our family business complete regulatory protection. Their partners combine deep CA expertise with a highly personalized, client-first approach."
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-[#FCFBFA] relative overflow-hidden">
      
      {/* Background gradients */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-luxury-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-primary-100/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Client Success
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Trusted by Leaders & Innovators in <span className="italic font-light">Pune</span>
          </h2>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* Left Block: Google Rating Trust Badge */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="p-8 bg-white border border-luxury-200/50 shadow-md rounded-[2rem] w-full max-w-xs flex flex-col items-center">
              
              {/* Google Brand Element */}
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="font-semibold text-xs tracking-wider text-primary-950 uppercase">Google Reviews</span>
              </div>

              {/* Numerical Rating */}
              <h3 className="font-serif text-5xl font-bold text-primary-950 mb-2">4.9</h3>
              
              {/* Stars */}
              <div className="flex text-amber-500 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" className="stroke-none" />)}
              </div>

              <p className="text-[10px] tracking-wider uppercase font-semibold text-luxury-600 mb-6">
                Based on 148 reviews
              </p>

              {/* Verified Badge */}
              <div className="text-[9px] text-primary-800/60 font-light pt-4 border-t border-luxury-100 w-full text-center">
                100% Verified Corporate Clients
              </div>

            </div>
          </div>

          {/* Right Block: Testimonial Carousel */}
          <div className="lg:col-span-8 relative">
            
            {/* Quote watermark */}
            <div className="absolute top-4 left-6 text-luxury-100 select-none -z-10">
              <Quote size={80} className="opacity-40" />
            </div>

            <div className="bg-white border border-luxury-200/50 shadow-lg rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
              
              {/* Carousel Animation Container */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Stars */}
                    <div className="flex text-amber-500 mb-6">
                      {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" className="stroke-none" />
                      ))}
                    </div>

                    {/* Testimonial text */}
                    <p className="text-sm md:text-base text-primary-900/90 leading-relaxed font-light mb-8 italic">
                      "{reviews[activeIndex].content}"
                    </p>
                  </div>

                  {/* Profile info */}
                  <div className="flex items-center gap-4 pt-6 border-t border-luxury-100">
                    <img 
                      src={reviews[activeIndex].avatar} 
                      alt={reviews[activeIndex].name} 
                      className="w-12 h-12 rounded-full object-cover border border-luxury-300"
                    />
                    <div className="flex flex-col">
                      <span className="font-serif text-sm font-semibold text-primary-950">
                        {reviews[activeIndex].name}
                      </span>
                      <span className="text-[9px] tracking-widest uppercase text-luxury-500 font-semibold mt-1">
                        {reviews[activeIndex].treatment} • {reviews[activeIndex].location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="absolute bottom-8 right-8 flex gap-2">
                <button
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-full border border-luxury-300 hover:bg-luxury-100 text-luxury-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="w-8 h-8 rounded-full border border-luxury-300 hover:bg-luxury-100 text-luxury-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
