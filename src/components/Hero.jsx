import React from 'react';
import { motion } from 'framer-motion';

/* Floating dust particles — fewer on small screens */
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
const PARTICLE_COUNT = isMobile ? 10 : 28;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 1.5 + 0.5,
  delay: Math.random() * 5,
  dur: 4 + Math.random() * 6,
}));

const Hero = ({ setActiveSection }) => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">

      {/* Ambient violet glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(138,43,226,0.08) 0%, transparent 70%)' }}
      />

      {/* Floating particles */}
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ opacity: [0.1, 0.6, 0.1], y: [0, -20, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Fine horizontal scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)' }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-6">

        {/* Status badge */}
        <motion.div
          className="inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.04] px-5 py-2 rounded-full mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A2BE2] shadow-[0_0_8px_#8A2BE2] animate-pulse" />
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Filmmaker · Cinematographer · Game Developer · UI/UX Designer
          </span>
        </motion.div>

        {/* AKHIL — fluid hero title, scales clamp(3rem,15vw,8rem) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="float"
        >
          <h1
            className="hero-title select-none"
            style={{
              background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.45) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            AKHIL
          </h1>
        </motion.div>

        {/* Sub-headline — fluid letter spacing on mobile */}
        <motion.p
          className="section-label mt-6 mb-10 px-4"
          style={{ letterSpacing: 'clamp(0.15em, 0.4em, 0.4em)', color: 'rgba(255,255,255,0.35)', maxWidth: '90vw' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          DEFYING CONVENTIONS IN FILM &amp; DEV
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <button
            className="btn-primary interactive"
            onClick={() => setActiveSection('film')}
          >
            View Filmography
          </button>

          <button
            className="btn-ghost interactive"
            onClick={() => setActiveSection('contact')}
          >
            Get In Touch
          </button>
        </motion.div>

      </div>{/* end text-center content */}

      {/* Scroll hint — absolute to the section, not inside the content block */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <motion.div
          className="w-4 h-7 border border-white/15 rounded-full flex items-start justify-center pt-1.5"
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-0.5 h-1.5 bg-[#8A2BE2] rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
        <span className="section-label" style={{ letterSpacing: '0.3em', color: 'rgba(255,255,255,0.2)' }}>
          SCROLL
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
