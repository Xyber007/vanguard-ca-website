import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowLeftRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const activeCase = {
    title: 'Systems Optimization & Tax Structural Restructuring',
    advisory: 'Karan Deshmukh, FCA',
    details: 'A mid-size manufacturing client in Pune presented with complex inter-state GST reconciliation errors and fragmented tax structures. Restructured using Vanguard cloud advisory systems and corporate entity mapping.',
    // Elegant financial charts/dashboards
    beforeImg: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  };

  return (
    <section id="results" className="py-24 bg-[#f6f4ed] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
            Systems Overview
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight">
            Compliance Evolution: <span className="italic font-light">Traditional vs. Cloud-Optimized</span>
          </h2>
          <p className="text-xs md:text-sm text-primary-800/60 font-light mt-4">
            Drag the slider to interactively compare traditional finance stacks with our cloud-integrated tax frameworks.
          </p>
          <div className="w-12 h-[1px] bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Before After Showcase Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Slider Widget */}
          <div className="lg:col-span-7 flex justify-center">
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full max-w-[480px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-luxury-300 select-none cursor-ew-resize bg-primary-900"
            >
              {/* After Image (Right/Default Background) */}
              <img 
                src={activeCase.afterImg} 
                alt="Vanguard cloud-optimized dashboard" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-95"
              />
              
              {/* After Label */}
              <div className="absolute right-6 top-6 bg-glass border border-luxury-200/50 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-bold text-primary-900 z-20">
                Vanguard Cloud Stack
              </div>

              {/* Before Image Overlay (Left, cropped dynamically) */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                <div className="absolute inset-y-0 left-0 w-[480px] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width || 480 }}>
                  <img 
                    src={activeCase.beforeImg} 
                    alt="Traditional manual spreadsheet stack" 
                    className="absolute inset-0 w-full h-full object-cover filter saturate-[0.7] contrast-[0.95]"
                  />
                </div>
              </div>

              {/* Before Label */}
              <div className="absolute left-6 top-6 bg-glass-dark border border-luxury-800/30 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-bold text-luxury-200 z-20">
                Traditional Manual
              </div>

              {/* Slider Controller Line */}
              <div 
                className="absolute inset-y-0 w-[2px] bg-luxury-400 z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Handle Circle */}
                <div 
                  onMouseDown={() => setIsDragging(true)}
                  onTouchStart={() => setIsDragging(true)}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary-900 text-luxury-400 shadow-2xl border border-luxury-400/50 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-primary-800 hover:text-white transition-colors"
                >
                  <ArrowLeftRight size={16} />
                </div>
              </div>

            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            {/* Case Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luxury-100 border border-luxury-300/40 w-fit mb-6">
              <Sparkles size={12} className="text-luxury-500" />
              <span className="text-[10px] tracking-widest uppercase font-semibold text-primary-800">
                Featured Integration Case Study
              </span>
            </div>

            {/* Case Title */}
            <h3 className="font-serif text-2xl md:text-3xl text-primary-950 font-normal leading-tight mb-4">
              {activeCase.title}
            </h3>
            
            {/* Case Leader */}
            <p className="text-[10px] tracking-widest uppercase text-luxury-600 font-semibold mb-6">
              Advisory Lead: {activeCase.advisory}
            </p>

            {/* Case Details */}
            <p className="text-xs md:text-sm text-primary-800/80 leading-relaxed font-light mb-8">
              {activeCase.details}
            </p>

            {/* Highlighted Callout */}
            <div className="p-6 bg-white border border-luxury-200/50 rounded-2xl">
              <h4 className="text-[11px] tracking-widest uppercase font-bold text-primary-900 mb-2">
                Outcomes Mapped:
              </h4>
              <p className="text-[10px] uppercase tracking-wider text-primary-800/70 font-semibold leading-relaxed">
                • ₹1.2Cr input credit recovery <br />
                • 100% automated GST reconciliations <br />
                • Consolidated corporate entities tax optimization
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
