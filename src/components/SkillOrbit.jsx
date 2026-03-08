import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = {
    core: {
        color: '#FFFFFF',
        label: 'The Core',
        items: ['Game Architecture', 'UX Psychology', 'Cinematic Vision']
    },
    dev: {
        color: '#00E5FF',
        label: 'Engine & Code',
        items: ['Unity (C#)', 'Unreal Engine (C++)']
    },
    design: {
        color: '#FF007F',
        label: 'Design & Production',
        items: ['Figma', 'Video Editing', 'UI Animation', 'Canva']
    }
};

const SkillOrbit = () => {
    const [activeOrbit, setActiveOrbit] = useState(null);

    return (
        <section className="relative min-h-screen py-32 flex flex-col items-center justify-center overflow-hidden">

            {/* Background illumination based on active orbit */}
            <AnimatePresence>
                {activeOrbit && (
                    <motion.div
                        key={activeOrbit}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.05 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 z-0 pointer-events-none"
                        style={{
                            background: `radial-gradient(circle at 50% 50%, ${skillsData[activeOrbit].color} 0%, transparent 60%)`
                        }}
                    />
                )}
            </AnimatePresence>

            <div className="container relative z-10 w-full mb-16">
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-[2px] w-12 bg-[#00E5FF]"></div>
                    <h2 className="text-sm tracking-[0.3em] uppercase text-[#00E5FF] font-bold">Skills & Tools</h2>
                </div>
                <h3 className="text-4xl font-bold font-heading">Design & Development Stack</h3>
            </div>

            <div className="relative w-full max-w-4xl mx-auto h-[600px] flex items-center justify-center z-10">

                {/* Core (Singularity) */}
                <div
                    className="absolute z-30 flex flex-col items-center justify-center interactive group rounded-full w-48 h-48 border border-white/20 bg-black/50 backdrop-blur-md cursor-none"
                    onMouseEnter={() => setActiveOrbit('core')}
                    onMouseLeave={() => setActiveOrbit(null)}
                >
                    <motion.div
                        className="absolute inset-0 rounded-full border border-white/10"
                        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="text-white/50 text-xs tracking-widest uppercase mb-2">The Core</span>
                    <ul className="text-center space-y-1">
                        {skillsData.core.items.map((skill, i) => (
                            <li key={i} className={`font-medium ${activeOrbit === 'core' ? 'text-white' : 'text-white/70'}`}>{skill}</li>
                        ))}
                    </ul>
                </div>

                {/* Inner Orbit (Dev) */}
                <motion.div
                    className="absolute z-20 rounded-full border border-dashed border-[#00E5FF]/20 flex items-center justify-center interactive"
                    style={{ width: '400px', height: '400px' }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    onMouseEnter={() => setActiveOrbit('dev')}
                    onMouseLeave={() => setActiveOrbit(null)}
                >
                    {skillsData.dev.items.map((skill, i) => {
                        const angle = (i / skillsData.dev.items.length) * Math.PI * 2;
                        const x = Math.cos(angle) * 200;
                        const y = Math.sin(angle) * 200;

                        return (
                            <motion.div
                                key={i}
                                className={`absolute w-max bg-black/80 backdrop-blur-sm border px-3 py-1 text-sm rounded-md shadow-[0_0_15px_rgba(0,229,255,0.2)] cursor-none
                  ${activeOrbit === 'dev' ? 'border-[#00E5FF] text-[#00E5FF]' : 'border-[#00E5FF]/30 text-white/60'}`}
                                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)' }}
                                animate={{ rotate: 360 }} // Counter-rotate so text stays upright
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            >
                                {skill}
                            </motion.div>
                        )
                    })}
                </motion.div>

                {/* Outer Orbit (Design) */}
                <motion.div
                    className="absolute z-10 rounded-full border border-dashed border-[#FF007F]/20 flex items-center justify-center interactive"
                    style={{ width: '650px', height: '650px' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    onMouseEnter={() => setActiveOrbit('design')}
                    onMouseLeave={() => setActiveOrbit(null)}
                >
                    {skillsData.design.items.map((skill, i) => {
                        const angle = (i / skillsData.design.items.length) * Math.PI * 2;
                        const x = Math.cos(angle) * 325;
                        const y = Math.sin(angle) * 325;

                        return (
                            <motion.div
                                key={i}
                                className={`absolute w-max bg-black/80 backdrop-blur-sm border px-4 py-1.5 text-sm rounded-full shadow-[0_0_15px_rgba(255,0,127,0.2)] cursor-none
                  ${activeOrbit === 'design' ? 'border-[#FF007F] text-[#FF007F]' : 'border-[#FF007F]/30 text-white/50'}`}
                                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, transform: 'translate(-50%, -50%)' }}
                                animate={{ rotate: -360 }} // Counter-rotate so text stays upright
                                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                            >
                                {skill}
                            </motion.div>
                        )
                    })}
                </motion.div>

            </div>

        </section>
    );
};

export default SkillOrbit;
