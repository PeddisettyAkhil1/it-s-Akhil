import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const InputField = ({ name, label, type = "text", isTextArea = false, isFocused, setFocusedField }) => {
    return (
        <div className="relative mb-6 group">
            <label className={`absolute -top-3 left-4 px-1 text-[9px] font-mono tracking-[0.2em] transition-colors z-10 bg-[#0B0B0C] ${isFocused ? 'text-[#00E5FF]' : 'text-white/40'}`}>
                {label}
            </label>

            {/* Scanline Effect when focused */}
            {isFocused && (
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,229,255,0.05)_50%)] bg-[size:100%_4px] pointer-events-none rounded z-0 animate-pulse"></div>
            )}

            {isTextArea ? (
                <textarea
                    name={name}
                    required
                    placeholder={`Enter ${label.replace(/[\[\]]/g, '').trim().toLowerCase()}`}
                    onFocus={() => setFocusedField(name)}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full min-h-[120px] bg-black/40 border p-4 text-white font-mono text-sm outline-none resize-none relative z-10 transition-colors placeholder:text-white/20 ${isFocused ? 'border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.15)]' : 'border-white/20 group-hover:border-white/50'}`}
                />
            ) : (
                <input
                    type={type}
                    name={name}
                    required
                    placeholder={`Enter ${label.replace(/[\[\]]/g, '').trim().toLowerCase()}`}
                    onFocus={() => setFocusedField(name)}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full h-12 bg-black/40 border px-4 text-white font-mono text-sm outline-none relative z-10 transition-colors placeholder:text-white/20 ${isFocused ? 'border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.15)]' : 'border-white/20 group-hover:border-white/50'}`}
                />
            )}
        </div>
    );
};

const ZeroGFooter = () => {
    const formRef = useRef();
    const [focusedField, setFocusedField] = useState(null);
    const [submitState, setSubmitState] = useState('idle');

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setSubmitState('sending');

        try {
            const formData = new FormData(formRef.current);
            const response = await fetch('http://localhost:5174/', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setSubmitState('success');
                formRef.current.reset();
                setTimeout(() => setSubmitState('idle'), 3000);
            } else {
                setSubmitState('error');
                setTimeout(() => setSubmitState('idle'), 3000);
            }
        } catch (error) {
            setSubmitState('error');
            setTimeout(() => setSubmitState('idle'), 3000);
        }
    };

    return (
        <footer id="contact" className="relative w-full h-screen border-t border-white/10 bg-[#0B0B0C] pt-20 pb-8 flex flex-col justify-center items-center overflow-hidden z-20">
            {/* Background Tech Grid */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9InRyYW5zcGFyZW50Ii8+PHBhdGggZD0iTTAgOEwwIDBMMCAwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-50 z-0 pointer-events-none"></div>

            <div className="container mx-auto relative z-10 flex flex-col items-center">

                {/* Header Sequence */}
                <div className="text-center mb-4">
                    <motion.div
                        className="inline-flex items-center gap-2 border border-[#FF007F]/40 bg-[#FF007F]/10 px-4 py-1 rounded-full mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="w-2 h-2 rounded-full bg-[#FF007F] animate-pulse"></div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF007F]">Terminal 4: Active</span>
                    </motion.div>

                    <h3 className="text-3xl md:text-4xl font-bold font-heading mb-3 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Let's Connect</h3>
                    <p className="text-white/50 text-xs font-mono tracking-[0.3em] uppercase">Open for freelance & full-time UI/UX opportunities</p>
                </div>

                {/* Form & Sandbox Container */}
                <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-6">

                    {/* Futuristic Form */}
                    <motion.form
                        ref={formRef}
                        onSubmit={handleFormSubmit}
                        className="relative p-6 bg-[#0D1117]/80 backdrop-blur-xl border border-white/10 rounded-xl"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        {/* Corner Accents */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00E5FF]"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FF007F]"></div>

                        <InputField name="name" label="[ YOUR NAME ]" isFocused={focusedField === 'name'} setFocusedField={setFocusedField} />
                        <InputField name="email" label="[ YOUR EMAIL ]" type="email" isFocused={focusedField === 'email'} setFocusedField={setFocusedField} />
                        <InputField name="message" label="[ YOUR MESSAGE ]" isTextArea={true} isFocused={focusedField === 'message'} setFocusedField={setFocusedField} />

                        {/* Submit Button */}
                        <div className="relative h-12 w-full mt-6">
                            <AnimatePresence mode="wait">
                                {submitState === 'idle' && (
                                    <motion.button
                                        key="idle"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        type="submit"
                                        className="interactive w-full h-full bg-white/5 border border-white/20 text-white font-mono tracking-widest uppercase hover:bg-white/10 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all group relative overflow-hidden"
                                    >
                                        <span className="relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,1)]">Send Message</span>
                                        {/* Glitch/Hover effect */}
                                        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(0,229,255,0.2),transparent)] -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
                                    </motion.button>
                                )}

                                {submitState === 'sending' && (
                                    <motion.div
                                        key="sending"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="w-full h-full border border-[#00E5FF]/50 bg-[#00E5FF]/10 flex items-center p-1 relative overflow-hidden"
                                    >
                                        <motion.div
                                            className="h-full bg-[#00E5FF] relative z-10"
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{ duration: 2, ease: "linear" }}
                                        />
                                        <span className="font-mono text-xs text-white z-20 mix-blend-difference">SENDING...</span>
                                    </motion.div>
                                )}

                                {submitState === 'success' && (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="w-full h-full border border-green-500/50 bg-green-500/10 flex items-center justify-center"
                                    >
                                        <span className="font-mono text-sm tracking-widest uppercase text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Message Sent!</span>
                                    </motion.div>
                                )}

                                {submitState === 'error' && (
                                    <motion.div
                                        key="error"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="w-full h-full border border-red-500/50 bg-red-500/10 flex items-center justify-center"
                                    >
                                        <span className="font-mono text-sm tracking-widest uppercase text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]">Failed — Try Again</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.form>

                    {/* Zero-G Social Sandbox */}
                    <motion.div
                        className="relative h-full flex flex-col justify-center"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="mb-4">
                            <h4 className="font-mono text-sm text-[#00E5FF] uppercase tracking-widest border-b border-[#00E5FF]/20 pb-2 inline-block">Connect With Me</h4>
                            <p className="text-[10px] text-white/40 mt-2 tracking-widest uppercase">akhilpeddisetty@gmail.com</p>
                            <p className="text-[10px] text-white/30 mt-1 tracking-widest uppercase">+91 6305485553 • Vijayawada, India</p>
                        </div>

                        {/* Social links */}
                        <div className="flex flex-col gap-3 mb-6">
                            <a href="https://www.linkedin.com/in/akhil-peddisetty/" target="_blank" rel="noopener noreferrer" className="interactive flex items-center gap-3 px-4 py-3 border border-white/10 rounded-lg text-xs font-mono text-white/60 hover:border-[#00E5FF]/40 hover:text-[#00E5FF] transition-colors">
                                <div className="w-2 h-2 rounded-full bg-[#0A66C2]"></div>
                                LinkedIn
                            </a>
                            <a href="https://www.figma.com/team_invite/redeem/5tXEfk57HrxoHZMTgGKW8k?t=Noc6D6bGpHwWP5Ba-21" target="_blank" rel="noopener noreferrer" className="interactive flex items-center gap-3 px-4 py-3 border border-white/10 rounded-lg text-xs font-mono text-white/60 hover:border-purple-400/40 hover:text-purple-400 transition-colors">
                                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                Figma
                            </a>
                            <a href="https://github.com/PeddisettyAkhil1" target="_blank" rel="noopener noreferrer" className="interactive flex items-center gap-3 px-4 py-3 border border-white/10 rounded-lg text-xs font-mono text-white/60 hover:border-white/40 hover:text-white transition-colors">
                                <div className="w-2 h-2 rounded-full bg-white/60"></div>
                                GitHub
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Copyright */}
                <div className="w-full text-center text-[10px] text-white/30 tracking-widest font-mono uppercase border-t border-white/10 pt-8">
                    © {new Date().getFullYear()} Peddisetty Akhil • Game Dev & Designer • All rights reserved
                </div>
            </div>
        </footer>
    );
};

export default ZeroGFooter;

