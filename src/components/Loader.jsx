import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinished }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(() => {
              document.body.style.overflow = 'unset';
              onFinished();
            }, 600);
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = 'unset';
    };
  }, [onFinished]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-950 text-luxury-50"
        >
          <div className="relative flex flex-col items-center max-w-xs px-6">
            {/* Animated Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="w-20 h-20 mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <path d="M50 12L85 47V53L50 88L15 53V47L50 12Z" stroke="#c5a880" strokeWidth="4" strokeLinejoin="round" />
                <path d="M35 40L50 68L65 40" stroke="#c5a880" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M50 28V68" stroke="#c5a880" strokeWidth="4" strokeLinecap="round" />
                <circle cx="50" cy="76" r="3.5" fill="#c5a880" />
              </svg>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif text-2xl tracking-[0.2em] text-center uppercase mb-1 font-semibold text-luxury-100"
            >
              Vanguard
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[9px] tracking-[0.35em] uppercase text-luxury-500 mb-8"
            >
              Chartered Accountants
            </motion.p>

            {/* Premium Loader Bar */}
            <div className="w-48 h-[2px] bg-primary-900 rounded-full overflow-hidden mb-3 relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-luxury-400 to-luxury-500 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            
            {/* Loading Percentage */}
            <motion.span 
              className="font-mono text-xs tracking-widest text-luxury-500"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {Math.min(progress, 100)}%
            </motion.span>
          </div>
          
          <div className="absolute bottom-10 text-[9px] tracking-widest text-luxury-600 uppercase">
            Baner, Pune
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
