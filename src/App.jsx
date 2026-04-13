import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Filmography from './components/Filmography';
import TechStack from './components/TechStack';
import Legacy from './components/Legacy';
import ContactFooter from './components/ContactFooter';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const sectionVariants = {
    initial: { opacity: 0, filter: 'blur(12px)', y: 20 },
    animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
    exit:    { opacity: 0, filter: 'blur(12px)', y: -20 },
  };
  const sectionTransition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#000] text-white selection:bg-[#8A2BE2]/60 selection:text-white relative">
      <div className="void-bg" />
      <div className="noise-overlay" />

      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <CustomCursor />

      <AnimatePresence mode="wait">
        {activeSection === 'home' && (
          <motion.div key="home" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <Hero setActiveSection={setActiveSection} />
          </motion.div>
        )}
        {activeSection === 'about' && (
          <motion.div key="about" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <About />
          </motion.div>
        )}
        {activeSection === 'film' && (
          <motion.div key="film" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <Filmography />
          </motion.div>
        )}
        {activeSection === 'tech' && (
          <motion.div key="tech" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <TechStack />
          </motion.div>
        )}
        {activeSection === 'legacy' && (
          <motion.div key="legacy" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <Legacy setActiveSection={setActiveSection} />
          </motion.div>
        )}
        {activeSection === 'contact' && (
          <motion.div key="contact" variants={sectionVariants} initial="initial" animate="animate" exit="exit" transition={sectionTransition} className="absolute inset-0 overflow-y-auto scrollbar-hide">
            <ContactFooter />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
