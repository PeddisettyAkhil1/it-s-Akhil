import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const skills = [
        {
            category: "GAME ENGINES & CODE",
            items: ["Unity (C#)", "Unreal Engine (C++)", "C / C++", "HLSL / Shaders"]
        },
        {
            category: "DESIGN TOOLS",
            items: ["Figma (Prototyping)", "Wireframing & User Flows", "Canva", "UX Research"]
        },
        {
            category: "DEVELOPMENT",
            items: ["React.js", "JavaScript", "HTML / CSS", "Python / SQL"]
        }
    ];

    return (
        <section id="about" className="relative h-screen pt-20 pb-8 flex flex-col justify-center items-center overflow-hidden">
            <div className="container relative z-10 w-full max-w-6xl mx-auto">

                {/* Module Header */}
                <motion.div
                    className="mb-6 flex items-center gap-4"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="h-[2px] w-12 bg-[#FF007F]"></div>
                    <h2 className="text-sm tracking-[0.3em] uppercase text-[#FF007F] font-bold">About Me</h2>
                </motion.div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Bio Panel */}
                    <motion.div
                        className="glass-panel bg-[#0D1117]/80 p-5 md:p-6 relative overflow-hidden rounded-xl border border-white/5"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#00E5FF]/10 to-transparent blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>

                        {/* Role badge */}
                        <div className="flex items-center gap-2 mb-4 text-[10px] font-mono text-[#00E5FF] tracking-widest uppercase">
                            <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full animate-pulse"></div>
                            Game Developer • UX/UI Designer • Video Editor
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                            Merging <span className="text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]">clean design systems</span> with high-end cinematic storytelling.
                        </h3>

                        <div className="space-y-2 text-sm text-white/70 font-light leading-relaxed border-l-2 border-[#FF007F]/50 pl-5">
                            <p>
                                Innovative creator specializing in the intersection of technical development and user-centered design. Proficient in <strong className="text-white/90">Unity</strong> and <strong className="text-white/90">Unreal Engine</strong>, with a strong focus on crafting intuitive interfaces in Figma and engaging cinematic content through video editing.
                            </p>
                            <p>
                                B.Tech in Computer Science at <strong className="text-white/90">KL University</strong>, Vijayawada — <strong className="text-white/90">CGPA: 8.65/10.0</strong>
                            </p>
                            <p>
                                Dedicated to delivering immersive digital products by merging design, code, and <span className="text-white/90 uppercase text-xs tracking-wide font-semibold">cinematic storytelling</span>.
                            </p>
                        </div>

                        {/* Tools used */}
                        <div className="mt-4 flex flex-wrap gap-2">
                            {["Unity", "Unreal Engine", "Figma", "React.js", "C#", "C++", "Python", "JavaScript"].map((tool) => (
                                <span key={tool} className="px-3 py-1 text-[10px] font-mono tracking-wider border border-white/10 text-white/50 rounded-full bg-white/5 hover:text-[#00E5FF] hover:border-[#00E5FF]/30 transition-colors">
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Skills + Experience */}
                    <motion.div
                        className="flex flex-col gap-3"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {skills.map((group, gi) => (
                            <div
                                key={gi}
                                className="glass-panel bg-[#0D1117]/80 p-4 pt-5 rounded-xl border border-white/5 relative overflow-visible group hover:border-[#00E5FF]/20 transition-colors"
                            >
                                <div className="absolute -top-2.5 left-4 bg-[#0B0B0C] px-2 text-[9px] font-mono text-[#FF007F] tracking-[0.2em] z-10">{group.category}</div>
                                <div className="grid grid-cols-2 gap-2 mt-1">
                                    {group.items.map((item, ii) => (
                                        <div key={ii} className="flex items-center gap-2 text-xs text-white/60 font-mono">
                                            <div className="w-1 h-1 bg-[#00E5FF] rounded-full flex-shrink-0"></div>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Creative Leadership */}
                        <div className="glass-panel bg-[#0D1117]/80 p-4 pt-5 rounded-xl border border-white/5 relative overflow-visible">
                            <div className="absolute -top-2.5 left-4 bg-[#0B0B0C] px-2 text-[9px] font-mono text-[#FF007F] tracking-[0.2em] z-10">CREATIVE LEADERSHIP</div>
                            <div className="space-y-1.5 mt-1">
                                <div className="flex items-center gap-2 text-xs text-white/60 font-mono">
                                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                                    Director — Short Film "Nija Chitram"
                                </div>
                                <div className="flex items-center gap-2 text-xs text-white/60 font-mono">
                                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                                    AD — Song "Sagipoo" & Cover "Parichayamilla"
                                </div>
                                <div className="flex items-center gap-2 text-xs text-white/60 font-mono">
                                    <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                                    Full-Stack Dev — 2 Hackathon Competitions
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
