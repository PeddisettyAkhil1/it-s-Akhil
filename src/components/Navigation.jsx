import React from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home',        target: 'home',    short: '⌂'  },
  { name: 'About',       target: 'about',   short: 'Me' },
  { name: 'Film',        target: 'film',    short: '🎬' },
  { name: 'Tech',        target: 'tech',    short: '</>' },
  { name: 'Legacy',      target: 'legacy',  short: '3A' },
  { name: 'Contact',     target: 'contact', short: '✉'  },
];

/* Shared pill inner — same layout used in both desktop + mobile nav */
const PillInner = ({ activeSection, setActiveSection, short = false, instanceId = 'nav' }) => (
  <>
    {navLinks.map((link) => (
      <button
        key={link.target}
        onClick={() => setActiveSection(link.target)}
        className="interactive relative px-3 md:px-4 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase rounded-full transition-colors duration-200 whitespace-nowrap"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        {activeSection === link.target && (
          <motion.div
            layoutId={`island-active-${instanceId}`}
            className="absolute inset-0 rounded-full bg-white"
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
          />
        )}
        <span
          className={`relative z-10 transition-colors duration-200 ${
            activeSection === link.target
              ? 'text-black font-bold'
              : 'text-white/50 hover:text-white/90'
          }`}
        >
          {/* On mobile show shortened label, desktop shows full name */}
          <span className="md:hidden">{link.short}</span>
          <span className="hidden md:inline">{link.name}</span>
        </span>
      </button>
    ))}
  </>
);

const Navigation = ({ activeSection, setActiveSection }) => {
  return (
    <>
      {/* ── DESKTOP: fixed top-center floating bar ─────────────────── */}
      <motion.nav
        className="nav-island-desktop fixed top-0 left-0 w-full z-[90] pt-6 px-6 items-center justify-between pointer-events-none"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo */}
        <button
          onClick={() => setActiveSection('home')}
          className="interactive pointer-events-auto group flex items-center gap-2"
        >
          <div className="w-7 h-7 border border-white/15 group-hover:border-[#8A2BE2] transition-colors flex items-center justify-center">
            <div className="w-2 h-2 bg-[#8A2BE2] group-hover:shadow-[0_0_10px_#8A2BE2] transition-shadow" />
          </div>
          <span
            style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.25em' }}
            className="text-[11px] font-bold uppercase text-white/70 group-hover:text-white transition-colors"
          >
            AKHIL
          </span>
        </button>

        {/* Dynamic Island pill */}
        <div className="dynamic-island pointer-events-auto flex items-center px-1.5 py-1.5 gap-0.5">
          <PillInner activeSection={activeSection} setActiveSection={setActiveSection} instanceId="desktop" />
        </div>

        {/* Resume */}
        <a
          href="/RenderCV_EngineeringResumes_Theme__10_.pdf"
          download
          className="interactive pointer-events-auto flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35 hover:text-[#8A2BE2] transition-colors duration-300 group"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          <svg className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
          </svg>
          Resume
        </a>
      </motion.nav>

      {/* ── MOBILE: fixed bottom floating pill (thumb-reachable) ────── */}
      <motion.div
        className="nav-island-mobile"
        style={{ left: '50%', x: '-50%' }}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dynamic-island flex items-center px-1 py-1 gap-0">
          <PillInner activeSection={activeSection} setActiveSection={setActiveSection} short instanceId="mobile" />
        </div>
      </motion.div>
    </>
  );
};

export default Navigation;
