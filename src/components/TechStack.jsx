import React from 'react';
import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';

const techItems = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <circle cx="12" cy="12" r="2.5" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(-60 12 12)" />
      </svg>
    ),
    label: 'React.js',
    desc: 'Frontend UI & SPAs',
    color: '#61DAFB',
    delay: 0,
  },
  {
    name: 'Unity',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <path d="M12 2L22 7v10L12 22 2 17V7L12 2Z" stroke="white" strokeWidth="1.2" fill="none" />
        <path d="M12 2v20M2 7l10 5 10-5" stroke="white" strokeWidth="0.8" strokeOpacity="0.5" />
      </svg>
    ),
    label: 'Unity',
    desc: 'Game Development (C#)',
    color: '#FFFFFF',
    delay: 0.1,
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <path d="M11.5 3C7.36 3 7 5.3 7 6.5V9h5v1H5.5C4.12 10 3 11.1 3 13v3c0 1.9 1.1 3 2.5 3H7v-2.5C7 14 8.2 13 9.5 13H14c1.4 0 2.5-1.1 2.5-2.5V6.5C16.5 4.1 15.1 3 11.5 3Z" fill="#4584B6" />
        <path d="M12.5 21c4.14 0 4.5-2.3 4.5-3.5V15h-5v-1h6.5c1.38 0 2.5-1.1 2.5-2.5V8c0-1.9-1.1-3-2.5-3H17v2.5C17 9 15.8 10 14.5 10H10c-1.4 0-2.5 1.1-2.5 2.5v4c0 2.4 1.4 3.5 5 3.5Z" fill="#FFD43B" />
        <circle cx="9.5" cy="6.5" r="0.8" fill="white" />
        <circle cx="14.5" cy="17.5" r="0.8" fill="white" />
      </svg>
    ),
    label: 'Python',
    desc: 'Scripting & Automation',
    color: '#FFD43B',
    delay: 0.2,
  },
  {
    name: 'Figma',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <rect x="7" y="3" width="5" height="5" rx="2.5" fill="#F24E1E" />
        <rect x="12" y="3" width="5" height="5" rx="2.5" fill="#FF7262" />
        <rect x="7" y="8" width="5" height="5" rx="2.5" fill="#A259FF" />
        <rect x="7" y="13" width="5" height="5" rx="2.5" fill="#0ACF83" />
        <circle cx="14.5" cy="10.5" r="2.5" fill="#1ABCFE" />
      </svg>
    ),
    label: 'Figma',
    desc: 'UI/UX & Prototyping',
    color: '#A259FF',
    delay: 0.3,
  },
  {
    name: 'Unreal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.2" />
        <path d="M9 8.5l6 3.5-6 3.5V8.5Z" fill="white" />
      </svg>
    ),
    label: 'Unreal Engine',
    desc: 'AAA Game Development (C++)',
    color: '#FFFFFF',
    delay: 0.4,
  },
  {
    name: 'JS',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10">
        <rect x="3" y="3" width="18" height="18" rx="1" fill="#F7DF1E" />
        <path d="M8 7v7c0 1.5-1 2-2 2" stroke="#323330" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 15c0 2 1.5 2.5 3 1.5" stroke="#323330" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M13 7v8" stroke="#323330" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: 'JavaScript',
    desc: 'Web & App Logic',
    color: '#F7DF1E',
    delay: 0.5,
  },
];

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  initial: { opacity: 0, y: 30, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* Tilt-enabled tech icon card */
const TechCard = ({ tech, i }) => {
  const tilt = useTilt(12, 1.04);
  const floatClass = i % 3 === 1 ? 'float-slow' : i % 3 === 2 ? 'float-fast' : 'float';
  return (
    <motion.div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      variants={cardVariant}
      className={`antigravity-card tilt-card relative p-6 group interactive flex flex-col gap-4 ${floatClass}`}
      style={{ animationDelay: `${i * 0.4}s` }}
    >
      <div className="tilt-glare" />
      <div
        className="w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(138,43,226,0.35)]"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
      >
        {tech.icon}
      </div>
      <div>
        <h3
          className="text-sm font-bold mb-1 tracking-[0.12em] uppercase group-hover:text-[#8A2BE2] transition-colors duration-300"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          {tech.label}
        </h3>
        <p className="text-xs text-white/35">{tech.desc}</p>
      </div>
      <div className="h-[1px] w-0 group-hover:w-full bg-[#8A2BE2] transition-all duration-500 ease-out" />
    </motion.div>
  );
};

/* Tilt-enabled dev project card */
const ProjectCard = ({ p, i }) => {
  const tilt = useTilt(8, 1.03);
  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className="antigravity-card tilt-card relative p-5 flex flex-col gap-3 group interactive"
    >
      <div className="tilt-glare" />
      <div className="flex items-center justify-between">
        <span className="chip">{p.type}</span>
        <span className="text-white/25 text-[10px] tracking-widest" style={{ fontFamily: 'Montserrat, sans-serif' }}>{p.year}</span>
      </div>
      <h4
        className="text-base font-bold tracking-wide group-hover:text-[#8A2BE2] transition-colors duration-300"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        {p.title}
      </h4>
      <p className="text-xs text-white/40 leading-relaxed flex-grow">{p.desc}</p>
      <div className="flex flex-wrap gap-1.5">
        {p.tools.map(t => <span key={t} className="chip">{t}</span>)}
      </div>
      {p.link ? (
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-[0.2em] uppercase text-[#8A2BE2] hover:text-white transition-colors font-semibold"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          View on Figma →
        </a>
      ) : (
        <span className="text-[10px] tracking-[0.15em] text-white/20" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          No live link yet
        </span>
      )}
    </div>
  );
};

const TechStack = () => {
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
          <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>Tech Stack</span>
        </motion.div>

        <motion.h2
          className="display-heading mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.12em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          TOOLS & TECHNOLOGIES
        </motion.h2>

        <motion.p
          className="text-sm text-white/40 mb-16 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          The precise instruments of creation — from game engines to design suites.
        </motion.p>

        {/* Tech grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {techItems.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} i={i} />
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <span className="accent-line" />
            <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>Dev Projects</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Job Portal',
                year: '2025',
                type: 'Full Stack',
                desc: 'React.js job search platform with high-speed filtering, routing, and REST API integration.',
                tools: ['React.js', 'React Router', 'Axios', 'REST API'],
                link: null,
              },
              {
                title: 'Food Ordering Platform',
                year: '2025',
                type: 'Full Stack',
                desc: 'End-to-end ordering platform – React frontend, Node.js backend, SQL database and real-time order tracking.',
                tools: ['React.js', 'Node.js', 'SQL', 'Auth'],
                link: null,
              },
              {
                title: 'UI/UX Design Systems',
                year: '2024–2025',
                type: 'UI/UX',
                desc: 'High-fidelity Figma prototypes for 4 platforms: Music, Food, Voting & Library apps.',
                tools: ['Figma', 'Wireframing', 'Prototyping'],
                link: 'https://www.figma.com/design/XuXUKF2ENEBAA3JTRBSXUT/',
              },
            ].map((p, i) => (
              <ProjectCard key={i} p={p} i={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
