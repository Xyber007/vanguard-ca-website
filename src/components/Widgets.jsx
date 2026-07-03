import React, { useState, useEffect } from 'react';
import { MessageSquare, Phone, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Widgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWhatsAppTooltip, setShowWhatsAppTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    
    const timer = setTimeout(() => {
      setShowWhatsAppTooltip(true);
      setTimeout(() => setShowWhatsAppTooltip(false), 5000);
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 items-end">
      
      {/* WhatsApp Floating Widget */}
      <div className="relative flex items-center">
        <AnimatePresence>
          {showWhatsAppTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="absolute right-16 bg-white text-primary-900 border border-luxury-200/50 shadow-lg px-4 py-2.5 rounded-2xl text-[11px] tracking-wide font-medium whitespace-nowrap z-50 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Chat with our advisory desk</span>
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-luxury-200/50 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href="https://wa.me/919876543210?text=Hi%2C%20I'd%20like%20to%20schedule%20a%20tax%20or%20audit%20consultation%20with%20Vanguard."
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowWhatsAppTooltip(true)}
          onMouseLeave={() => setShowWhatsAppTooltip(false)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl transition-colors z-40 group cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 group-hover:animate-ping duration-1000 -z-10" />
          <MessageSquare className="w-6 h-6 fill-current" />
        </motion.a>
      </div>

      {/* Floating Click-to-Call Widget */}
      <motion.a
        href="tel:+912068765432"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-primary-900 hover:bg-primary-800 text-luxury-500 rounded-full flex items-center justify-center shadow-2xl border border-luxury-400/20 z-40 cursor-pointer"
        aria-label="Call Board Line"
      >
        <Phone className="w-5 h-5 fill-current" />
      </motion.a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-luxury-100 hover:bg-luxury-200 border border-luxury-300 text-luxury-700 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      
    </div>
  );
}
