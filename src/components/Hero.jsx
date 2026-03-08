import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Hero = ({ setActiveSection }) => {
    const [compiling, setCompiling] = useState(false);

    const handleCompile = () => {
        if (compiling) return;
        setCompiling(true);
        setTimeout(() => {
            setCompiling(false);
            setActiveSection?.('projects');
        }, 1800);
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

            {/* Background particle dots */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-[2px] h-[2px] bg-white/30 rounded-full"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            opacity: [0.2, 0.8, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 4,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                        }}
                    />
                ))}

                {/* Central Core Glow */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#00E5FF] to-[#FF007F] rounded-full opacity-10 blur-[120px]"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.05, 0.1, 0.05],
                        rotate: [0, 90, 0]
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column — Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                    >
                        {/* Status badge */}
                        <motion.div
                            className="inline-flex items-center gap-2 border border-[#00E5FF]/30 bg-[#00E5FF]/5 px-4 py-1.5 rounded-full mb-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse"></div>
                            <span className="text-[10px] uppercase font-mono tracking-widest text-[#00E5FF]">Game Developer • UX/UI Designer • Video Editor</span>
                        </motion.div>

                        <motion.h1
                            className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter leading-[0.9] uppercase"
                            initial={{ filter: "blur(10px)", opacity: 0 }}
                            animate={{ filter: "blur(0px)", opacity: 1 }}
                            transition={{ duration: 1.5, delay: 0.2 }}
                        >
                            <span className="text-white">PEDDISETTY</span>
                            <br />
                            <span className="text-gradient">AKHIL</span>
                        </motion.h1>

                        <motion.p
                            className="text-base md:text-lg text-white/60 max-w-lg mb-8 font-light leading-relaxed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.8 }}
                        >
                            <span className="text-white/90 font-semibold uppercase tracking-widest text-sm">Game Developer & UX/UI Designer</span><br />
                            Crafting immersive experiences at the intersection of code, design, and cinematic storytelling.
                        </motion.p>

                        {/* Two CTA buttons like reference site */}
                        <motion.div
                            className="flex flex-wrap gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.2 }}
                        >
                            <button
                                onClick={() => setActiveSection?.('projects')}
                                className="interactive bg-white text-black px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#00E5FF] hover:text-black transition-all duration-300"
                            >
                                View Projects
                            </button>
                            <button
                                onClick={() => setActiveSection?.('contact')}
                                className="interactive bg-transparent border border-white/30 text-white/80 px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all duration-300"
                            >
                                Get In Touch
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column — 3D Gizmo / Visual Element */}
                    <motion.div
                        className="hidden lg:flex items-center justify-center"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                    >
                        <div className="w-64 h-64 relative flex items-center justify-center">
                            {/* Outer rotating ring */}
                            <motion.div
                                className="absolute w-64 h-64 rounded-full border border-white/10"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            >
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#00E5FF] rounded-full shadow-[0_0_8px_#00E5FF]"></div>
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FF007F] rounded-full shadow-[0_0_8px_#FF007F]"></div>
                            </motion.div>

                            {/* Inner counter-rotating ring */}
                            <motion.div
                                className="absolute w-40 h-40 rounded-full border border-white/5"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            >
                                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full"></div>
                            </motion.div>

                            {/* 3-Axis Gizmo - Clean Engine Style */}
                            <div className="w-32 h-32 relative flex items-center justify-center pointer-events-none">

                                {/* Core Sphere */}
                                <div className="absolute w-4 h-4 rounded-full bg-white/90 shadow-[0_0_15px_rgba(255,255,255,0.8),0_0_30px_rgba(0,229,255,0.3)] z-20 backdrop-blur-md"></div>

                                {/* Y Axis (Green / Up) */}
                                <div className="absolute left-1/2 bottom-[50%] w-[2px] h-[50px] bg-gradient-to-t from-[#4ade80]/10 to-[#4ade80] -translate-x-1/2 origin-bottom z-10">
                                    <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-b-[8px] border-transparent border-b-[#4ade80]"></div>
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-[#4ade80]">Y</span>
                                </div>

                                {/* X Axis (Magenta / Right) */}
                                <div className="absolute top-1/2 left-[50%] w-[50px] h-[2px] bg-gradient-to-r from-[#FF007F]/10 to-[#FF007F] -translate-y-1/2 origin-left z-10">
                                    <div className="absolute -right-[6px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-b-[4px] border-l-[8px] border-transparent border-l-[#FF007F]"></div>
                                    <span className="absolute -right-5 top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-[#FF007F]">X</span>
                                </div>

                                {/* Z Axis (Cyan / Down-Left) */}
                                <div className="absolute top-1/2 left-1/2 w-[2px] h-[55px] bg-gradient-to-b from-[#00E5FF]/10 to-[#00E5FF] origin-top z-30" style={{ transform: 'translateX(-50%) rotate(55deg)' }}>
                                    <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[8px] border-transparent border-t-[#00E5FF]"></div>
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-[#00E5FF]" style={{ transform: 'rotate(-55deg)' }}>Z</span>
                                </div>

                                {/* Minimal ambient glow */}
                                <div className="absolute w-32 h-32 bg-[#00E5FF]/5 rounded-full blur-[30px] z-0 pointer-events-none"></div>
                            </div>

                            {/* Glow halo */}
                            <div className="absolute w-32 h-32 bg-[#00E5FF]/5 rounded-full blur-3xl"></div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
