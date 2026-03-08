import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import SkillOrbit from './components/SkillOrbit';
import CaseStudies from './components/CaseStudies';
import ZeroGFooter from './components/ZeroGFooter';
import HUD from './components/HUD';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="h-screen w-screen overflow-hidden bg-transparent text-white selection:bg-[#FF007F] selection:text-white relative font-sans">
      <div className="void-background"></div>
      <div className="engine-grid"></div>

      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <HUD />
      <CustomCursor />

      {/* Content Area - Only active section renders */}
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.5 }}>
              <Hero setActiveSection={setActiveSection} />
            </motion.div>
          )}
          {activeSection === 'about' && (
            <motion.div key="about" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.5 }}>
              <About />
            </motion.div>
          )}
          {activeSection === 'projects' && (
            <motion.div key="projects" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.5 }}>
              <SkillOrbit />
              <CaseStudies />
            </motion.div>
          )}
          {activeSection === 'contact' && (
            <motion.div key="contact" initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.5 }}>
              <ZeroGFooter />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
