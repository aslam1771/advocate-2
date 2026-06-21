import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import WhyChooseUs from './components/WhyChooseUs';
import ClientsServed from './components/ClientsServed';
import Achievements from './components/Achievements';
import CaseResults from './components/CaseResults';
import Reviews from './components/Reviews';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingFAB from './components/FloatingFAB';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Scroll Progress Bar at the top of viewport */}
      <div className="scroll-progress-container">
        <div 
          className="scroll-progress-bar" 
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="loading-screen"
          >
            <div className="loading-logo">
              <span style={{ color: '#ffffff' }}>VANGUARD</span>
              <span style={{ color: 'var(--accent-color)', fontSize: '0.85rem', display: 'block', letterSpacing: '3px', textAlign: 'center', marginTop: '4px' }}>LEGAL &amp; PARTNERS</span>
            </div>
            <div className="loading-spinner" />
          </motion.div>
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Navigation Header */}
            <Navbar />

            {/* Core Body Sections */}
            <main>
              <Hero />
              <About />
              <PracticeAreas />
              <WhyChooseUs />
              <ClientsServed />
              <Achievements />
              <CaseResults />
              <Reviews />
              <Blog />
              <FAQ />
              <Booking />
              <Contact />
            </main>

            {/* Footer Details */}
            <Footer />

            {/* Floating Action Buttons */}
            <FloatingFAB />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
