import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Formspree setup (takes 60 seconds) ────────────────────────────────
   1. Go to https://formspree.io/ → Sign up for free.
   2. Click “New Form” → enter name, set email to akhilpeddisetty@gmail.com.
   3. Copy the Form ID from the endpoint URL (the part after /f/)
   4. Paste it below replacing YOUR_FORM_ID.
   ──────────────────────────────────────────────────────── */
const FORMSPREE_ID = 'YOUR_FORM_ID'; // e.g. 'xpwzjkgq'

const Field = ({ name, label, type = 'text', isTextArea = false, focused, setFocused }) => (
  <div className="relative mb-5 group">
    <label
      className="absolute -top-2.5 left-3 px-1.5 text-[9px] tracking-[0.2em] uppercase font-bold z-10"
      style={{
        fontFamily: 'Montserrat, sans-serif',
        background: '#000',
        color: focused ? '#8A2BE2' : 'rgba(255,255,255,0.3)',
        transition: 'color 0.2s',
      }}
    >
      {label}
    </label>

    {isTextArea ? (
      <textarea
        name={name}
        required
        rows={5}
        onFocus={() => setFocused(name)}
        onBlur={() => setFocused(null)}
        placeholder={`Type here...`}
        className="w-full bg-white/[0.03] border text-white text-sm font-light p-4 outline-none resize-none placeholder:text-white/15 transition-all duration-300"
        style={{
          borderColor: focused ? '#8A2BE2' : 'rgba(255,255,255,0.08)',
          boxShadow: focused ? '0 0 20px rgba(138,43,226,0.2)' : 'none',
          borderRadius: '4px',
        }}
      />
    ) : (
      <input
        type={type}
        name={name}
        required
        onFocus={() => setFocused(name)}
        onBlur={() => setFocused(null)}
        placeholder="Type here..."
        className="w-full h-12 bg-white/[0.03] border text-white text-sm font-light px-4 outline-none placeholder:text-white/15 transition-all duration-300"
        style={{
          borderColor: focused ? '#8A2BE2' : 'rgba(255,255,255,0.08)',
          boxShadow: focused ? '0 0 20px rgba(138,43,226,0.2)' : 'none',
          borderRadius: '4px',
        }}
      />
    )}
  </div>
);

const socials = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/akhil-peddisetty/',
    color: '#0A66C2',
    label: 'akhil-peddisetty',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/PeddisettyAkhil1',
    color: '#FFFFFF',
    label: 'PeddisettyAkhil1',
  },
  {
    name: 'Figma',
    url: 'https://www.figma.com/team_invite/redeem/5tXEfk57HrxoHZMTgGKW8k',
    color: '#A259FF',
    label: 'Figma Portfolio',
  },
];

const ContactFooter = () => {
  const formRef = useRef();
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const data = new FormData(formRef.current);
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        formRef.current?.reset();
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      console.error('Form error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <footer className="scroll-section pt-16 md:pt-28 pb-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="accent-line" />
          <span className="section-label" style={{ color: '#8A2BE2', letterSpacing: '0.35em' }}>Contact</span>
        </motion.div>

        <motion.h2
          className="display-heading mb-14"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '0.12em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          LET'S CONNECT
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

          {/* Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-card p-8 relative"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#8A2BE2]/50" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#8A2BE2]/50" />

            <Field name="from_name"  label="Your Name"    focused={focused === 'from_name'}  setFocused={setFocused} />
            <Field name="from_email" label="Your Email"   type="email" focused={focused === 'from_email'} setFocused={setFocused} />
            <Field name="message"    label="Your Message" isTextArea focused={focused === 'message'}    setFocused={setFocused} />

            <div className="relative h-12 mt-6">
              <AnimatePresence mode="wait">
                {status === 'idle' && (
                  <motion.button
                    key="idle"
                    type="submit"
                    className="btn-primary interactive w-full h-full text-xs"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ justifyContent: 'center' }}
                  >
                    Send Message
                  </motion.button>
                )}
                {status === 'sending' && (
                  <motion.div
                    key="sending"
                    className="w-full h-full flex items-center overflow-hidden relative"
                    style={{ border: '1px solid rgba(138,43,226,0.4)', background: 'rgba(138,43,226,0.05)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="h-full bg-[#8A2BE2]/30"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.8, ease: 'linear' }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] tracking-[0.3em] uppercase text-[#8A2BE2]"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Sending…
                    </span>
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div
                    key="success"
                    className="w-full h-full flex items-center justify-center"
                    style={{ border: '1px solid rgba(138,43,226,0.5)', background: 'rgba(138,43,226,0.08)' }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  >
                    <span className="text-[10px] tracking-[0.35em] uppercase text-[#8A2BE2] font-bold"
                          style={{ fontFamily: 'Montserrat, sans-serif', textShadow: '0 0 15px rgba(138,43,226,0.8)' }}>
                      ✓ Message Sent
                    </span>
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    key="error"
                    className="w-full h-full flex items-center justify-center"
                    style={{ border: '1px solid rgba(255,60,60,0.4)', background: 'rgba(255,60,60,0.06)' }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase text-red-400 font-bold"
                          style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      ✗ Failed — Try Again
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.form>

          {/* Info & socials */}
          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="mb-10">
              <div
                className="text-[10px] tracking-[0.4em] uppercase mb-3 font-bold"
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#8A2BE2' }}
              >
                Direct Reach
              </div>
              <a href="mailto:akhilpeddisetty@gmail.com" className="interactive text-white/60 hover:text-white transition-colors text-sm">
                akhilpeddisetty@gmail.com
              </a>
              <p className="text-white/30 text-xs mt-1">+91 6305485553 · Vijayawada, India</p>
            </div>

            <div
              className="text-[10px] tracking-[0.4em] uppercase mb-4 font-bold"
              style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(255,255,255,0.3)' }}
            >
              Find Me
            </div>

            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive glass-card flex items-center gap-4 px-5 py-3.5 group"
                  style={{ borderRadius: '8px' }}
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                  <div className="flex-1">
                    <div
                      className="text-xs font-bold tracking-widest uppercase group-hover:text-[#8A2BE2] transition-colors duration-300"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {s.name}
                    </div>
                    <div className="text-[10px] text-white/30 mt-0.5">{s.label}</div>
                  </div>
                  <span className="text-white/20 group-hover:text-[#8A2BE2] transition-colors text-xs">→</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Rule */}
        <div className="rule mb-8" />

        <div className="flex items-center justify-between flex-wrap gap-4">
          <p className="text-[10px] text-white/20 tracking-[0.3em] uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            © {new Date().getFullYear()} Peddisetty Akhil · All rights reserved
          </p>
          <p className="text-[10px] text-white/15 tracking-[0.2em] uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Three Arts Creations
          </p>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
