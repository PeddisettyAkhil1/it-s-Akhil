import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
  { year: '2022', event: 'Founded Three Arts Creations', icon: '✦' },
  { year: '2023', event: 'AD for "Nee Gunde Lona" & "Parichayamilla"', icon: '◈' },
  { year: '2024', event: 'Directed "Nija Chitra"', icon: '◉' },
  { year: '2025', event: 'Full-stack dev & hackathon winner', icon: '◆' },
];

const Legacy = ({ setActiveSection }) => {
  return (
    <section className="scroll-section pt-20 md:pt-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="accent-line" />
          <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>Legacy</span>
        </motion.div>

        <motion.h2
          className="display-heading mb-16"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.12em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          THREE ARTS CREATIONS
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Studio card */}
          <motion.div
            className="glass-card p-10 relative overflow-hidden float-slow"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            {/* Violet ambient */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(138,43,226,0.12) 0%, transparent 70%)' }}
            />

            {/* Corner marks */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#8A2BE2]/60" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#8A2BE2]/60" />

            <div
              className="text-[10px] tracking-[0.5em] uppercase mb-6 font-bold"
              style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2' }}
            >
              Founded 2022 — Vijayawada, India
            </div>

            {/* Logo-esque mark */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 flex items-center justify-center" style={{ border: '1.5px solid rgba(138,43,226,0.4)' }}>
                <div
                  className="text-2xl font-black tracking-widest"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2', textShadow: '0 0 20px rgba(138,43,226,0.6)' }}
                >
                  3A
                </div>
              </div>
              <div>
                <div
                  className="text-lg font-bold tracking-[0.15em] uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  Three Arts Creations
                </div>
                <div className="text-xs text-white/35 tracking-widest uppercase mt-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Film · Design · Code
                </div>
              </div>
            </div>

            <p className="text-sm text-white/50 leading-relaxed mb-6 border-l border-[#8A2BE2]/30 pl-5">
              A creative studio built at the intersection of filmmaking, visual design, and software
              engineering. Three Arts Creations produces short films, brand identities, and digital
              experiences that refuse to fit into a single category.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Filmmaking', 'Brand Design', 'Digital Products', 'Visual Storytelling'].map(t => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="flex flex-col gap-0"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.h3
              className="section-label mb-8"
              style={{ letterSpacing: '0.3em', color: 'rgba(255,255,255,0.35)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              TIMELINE
            </motion.h3>

            {milestones.map((m, i) => (
              <motion.div
                key={i}
                className="flex gap-6 group"
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                  <div
                    className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-sm group-hover:text-[#8A2BE2] transition-colors duration-300"
                    style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}
                  >
                    {m.icon}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-[1px] h-10 bg-gradient-to-b from-white/10 to-transparent" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-10">
                  <div
                    className="text-[10px] tracking-[0.3em] uppercase mb-1.5 font-bold"
                    style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2' }}
                  >
                    {m.year}
                  </div>
                  <div
                    className="text-sm font-medium text-white/65 group-hover:text-white/90 transition-colors duration-300"
                    style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.05em' }}
                  >
                    {m.event}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <button className="btn-primary interactive" onClick={() => setActiveSection('contact')}>
            Work With Akhil
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Legacy;
