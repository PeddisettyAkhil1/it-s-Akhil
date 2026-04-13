import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  {
    label: 'GAME ENGINES & CODE',
    items: ['Unity (C#)', 'Unreal Engine (C++)', 'C / C++', 'HLSL / Shaders'],
    delay: 0,
  },
  {
    label: 'DESIGN TOOLS',
    items: ['Figma (Prototyping)', 'Wireframing & User Flows', 'Canva', 'UX Research'],
    delay: 0.1,
  },
  {
    label: 'DEVELOPMENT',
    items: ['React.js', 'JavaScript', 'HTML / CSS', 'Python / SQL'],
    delay: 0.2,
  },
];

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const About = () => {
  return (
    <section className="scroll-section pt-20 md:pt-28">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="accent-line" />
          <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>About Me</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Bio card */}
          <motion.div
            className="glass-card p-8 relative overflow-hidden float-slow"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Corner accent */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#8A2BE2]/50" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#8A2BE2]/50" />

            <h2
              className="display-heading mb-6"
              style={{ fontSize: '2.2rem', letterSpacing: '0.08em', lineHeight: 1.2 }}
            >
              Merging{' '}
              <span style={{ color: '#8A2BE2', textShadow: '0 0 30px rgba(138,43,226,0.5)' }}>
                design systems
              </span>{' '}
              with cinematic storytelling.
            </h2>

            <div className="space-y-4 text-sm text-white/55 font-light leading-relaxed border-l border-[#8A2BE2]/30 pl-5">
              <p>
                Innovative creator specializing in the intersection of technical development and
                user-centered design. Proficient in{' '}
                <strong className="text-white/85">Unity</strong> and{' '}
                <strong className="text-white/85">Unreal Engine</strong>, with a strong focus on
                crafting intuitive interfaces and engaging cinematic content.
              </p>
              <p>
                B.Tech in Computer Science at{' '}
                <strong className="text-white/85">KL University</strong>, Vijayawada —{' '}
                <strong className="text-white/85">CGPA: 8.65 / 10.0</strong>
              </p>
              <p>
                Founder of{' '}
                <span className="text-[#8A2BE2] font-semibold uppercase text-xs tracking-wider">
                  Three Arts Creations
                </span>
                {' '}and Director of the short film{' '}
                <em className="text-white/75 not-italic font-semibold">"Nija Chitra"</em>.
              </p>
            </div>

            {/* Tool chips */}
            <div className="flex flex-wrap gap-2 mt-6">
              {['Unity', 'Unreal Engine', 'Figma', 'React.js', 'C#', 'C++', 'Python', 'JavaScript'].map(t => (
                <span key={t} className="chip interactive">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            className="flex flex-col gap-4"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            {skills.map((group, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glass-card p-6 relative group"
                style={{ animationDelay: `${group.delay}s` }}
              >
                <div
                  className="absolute -top-3 left-5 px-2 text-[9px] tracking-[0.25em] uppercase font-bold"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2', background: '#000', letterSpacing: '0.2em' }}
                >
                  {group.label}
                </div>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 mt-2">
                  {group.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-white/50">
                      <div className="w-1 h-1 rounded-full bg-[#8A2BE2] flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Creative Leadership */}
            <motion.div variants={fadeUp} className="glass-card p-6 relative">
              <div
                className="absolute -top-3 left-5 px-2 text-[9px] tracking-[0.25em] uppercase font-bold"
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2', background: '#000' }}
              >
                CREATIVE LEADERSHIP
              </div>
              <div className="space-y-2 mt-2">
                {[
                  'Director — Short Film "Nija Chitra"',
                  'AD — Song "Sagipoo" & Cover "Parichayamilla"',
                  'Full-Stack Dev — 2 Hackathon Competitions',
                  'Founder — Three Arts Creations',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/50">
                    <div className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
