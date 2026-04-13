import React from 'react';
import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';

const films = [
  {
    id: 'nija-chitra',
    title: 'Nija Chitra',
    year: '2024',
    role: 'Director',
    type: 'Short Film',
    description:
      'An introspective short film exploring identity and truth. Directed from concept to final cut — handling screenplay, scene blocking, cinematography, and post-production.',
    yt: 'https://youtu.be/CV5iyEiO7vw?si=eYIi26DWk6tPrpVY',
    featured: true,
  },
  {
    id: 'nee-gunde-lona',
    title: 'Nee Gunde Lona',
    year: '2023',
    role: 'Assistant Director',
    type: 'Original Song',
    description:
      'Assisted direction of an original Telugu song. Managed crew coordination, set design and shot composition across multiple shooting days.',
    yt: 'https://youtu.be/hmQ3L4D7Kc8?si=mxPgqY320f3-bZh4',
    featured: false,
  },
  {
    id: 'parichayamilla',
    title: 'Parichayamilla',
    year: '2023',
    role: 'Assistant Director',
    type: 'Cover Song',
    description:
      'Cover song production — managed talent direction, scheduling, and visual aesthetic from pre-production through to final render.',
    yt: 'https://youtu.be/w2lclbiT1to?si=hYrqPFXBcqG1sM5r',
    featured: false,
  },
];

/* Reusable tilt film card */
const FilmCard = ({ film, delay, floatClass }) => {
  const tilt = useTilt(8, 1.02);
  return (
    <motion.div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={`antigravity-card tilt-card overflow-hidden relative flex flex-col h-full ${floatClass}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      style={{ borderRadius: '20px' }}
    >
      {/* Glare layer */}
      <div className="tilt-glare" />

      {/* Cinematic display area */}
      {film.featured ? (
        /* Featured: full 21:9 letterbox bar */
        <div
          className="w-full relative overflow-hidden bg-black flex items-center justify-center flex-shrink-0"
          style={{ aspectRatio: '21/9', minHeight: '160px' }}
        >
          <div
            className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(138,43,226,0.18) 0%, transparent 65%)' }}
          />
          <div className="absolute top-0 inset-x-0 h-[9%] bg-black" />
          <div className="absolute bottom-0 inset-x-0 h-[9%] bg-black" />
          <motion.div
            className="absolute left-0 w-full h-[1px] bg-[#8A2BE2]/25 pointer-events-none"
            animate={{ top: ['10%', '88%', '10%'] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative z-10 text-center px-6">
            <div className="section-label mb-2" style={{ color: '#8A2BE2', letterSpacing: '0.4em' }}>FEATURED SHORT FILM</div>
            <h3
              className="display-heading"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', letterSpacing: '0.12em', lineHeight: 1.05 }}
            >
              {film.title.toUpperCase()}
            </h3>
            <p className="text-white/35 text-[10px] mt-2 tracking-[0.3em] uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Directed by Akhil
            </p>
          </div>
          <div className="absolute bottom-[9%] inset-x-0 flex items-center justify-center gap-3 px-6 flex-wrap">
            <span className="chip">Direction</span>
            <span className="chip">Cinematography</span>
            <span className="chip">Post-Production</span>
          </div>
        </div>
      ) : (
        /* Non-featured: compact header block — no forced aspect ratio */
        <div
          className="w-full relative overflow-hidden bg-black flex flex-col items-center justify-center flex-shrink-0 py-8"
          style={{ minHeight: '120px' }}
        >
          <div
            className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(138,43,226,0.12) 0%, transparent 65%)' }}
          />
          <motion.div
            className="absolute left-0 w-full h-[1px] bg-[#8A2BE2]/20 pointer-events-none"
            animate={{ top: ['5%', '95%', '5%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative z-10 text-center px-4">
            <div className="section-label mb-1.5" style={{ color: 'rgba(255,255,255,0.28)', letterSpacing: '0.35em' }}>
              {film.role.toUpperCase()}
            </div>
            <h3
              className="display-heading"
              style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2rem)', letterSpacing: '0.12em', lineHeight: 1.1 }}
            >
              {film.title.toUpperCase()}
            </h3>
          </div>
        </div>
      )}

      {/* Description */}
      <div className={`px-6 py-5 ${!film.featured ? 'pt-4' : ''}`}>
        {!film.featured && (
          <div className="flex items-center gap-3 mb-3">
            <span className="chip">{film.type}</span>
            <span className="text-white/30 text-[10px] tracking-widest" style={{ fontFamily: 'Montserrat, sans-serif' }}>{film.year}</span>
          </div>
        )}
        <p className="text-sm text-white/45 leading-relaxed mb-5">{film.description}</p>

        {/* YouTube CTA */}
        {film.yt && (
          <a
            href={film.yt}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive inline-flex items-center gap-2.5 group"
            onClick={e => e.stopPropagation()}
          >
            {/* YT play icon */}
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
              style={{ background: 'rgba(255,0,0,0.12)', border: '1px solid rgba(255,0,0,0.25)' }}
            >
              <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="#FF0000">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span
              className="text-[10px] font-bold tracking-[0.25em] uppercase transition-colors duration-300 text-white/40 group-hover:text-[#FF0000]"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Watch on YouTube
            </span>
            <svg
              className="w-3 h-3 text-white/20 group-hover:text-[#FF0000] group-hover:translate-x-1 transition-all duration-300"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        )}
      </div>
    </motion.div>
  );
};

const Filmography = () => {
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
          <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>Filmography</span>
        </motion.div>

        <motion.h2
          className="display-heading fluid-h2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          CINEMATIC WORK
        </motion.h2>

        {/* ── Responsive Bento Grid ──────────────────────────────── */}
        {/* Mobile: 1 column stacked
            Desktop (md+): 3-col asymmetric:
              [featured: col-span-2 row-span-2] [card] [card] */}
        <div className="bento-container">
          <motion.div
            className="bento-grid"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Featured — large */}
            <motion.div
              className="bento-feature"
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
            >
              <FilmCard film={films[0]} delay={0.15} floatClass="float-slow" />
            </motion.div>

            {/* Smaller cards fill remaining bento cells */}
            {films.slice(1).map((film, i) => (
              <motion.div
                key={film.id}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
              >
                <FilmCard film={film} delay={0} floatClass={i % 2 === 0 ? 'float' : 'float-fast'} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Filmography;
