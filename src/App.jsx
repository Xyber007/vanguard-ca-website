import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Widgets from './components/Widgets';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Preloading Screen */}
      <Loader onFinished={() => setIsLoading(false)} />

      {/* Main Page Reveal */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative min-h-screen flex flex-col justify-between"
          >
            {/* Glassmorphic Navbar */}
            <Navbar />

            {/* Main Content Sections */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Services />
              <BeforeAfter />
              <WhyChooseUs />
              <Process />
              <Testimonials />
              <FAQ />
              <Contact />
            </main>

            {/* Footer Directory */}
            <Footer />

            {/* Floating Quick Action Widgets */}
            <Widgets />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
