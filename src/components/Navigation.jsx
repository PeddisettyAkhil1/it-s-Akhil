import React from 'react';
import { motion } from 'framer-motion';

const navLinks = [
    { name: 'Home', target: 'home', shortcut: '01' },
    { name: 'About Me', target: 'about', shortcut: '02' },
    { name: 'Projects', target: 'projects', shortcut: '03' },
    { name: 'Contact', target: 'contact', shortcut: '04' },
];

const Navigation = ({ activeSection, setActiveSection }) => {
    return (
        <motion.nav
            className="fixed top-0 left-0 w-full z-[90] transition-all duration-500 pt-8"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
            <div className="container mx-auto flex justify-center pointer-events-none">
                <div className="pointer-events-auto interactive flex items-center gap-1 p-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full">
                    {navLinks.map((link) => (
                        <button
                            key={link.target}
                            onClick={() => setActiveSection(link.target)}
                            className="relative px-6 py-2 text-xs font-mono tracking-widest uppercase transition-colors group cursor-none"
                        >
                            <span className={`relative z-10 transition-colors duration-300 ${activeSection === link.target ? 'text-[#0B0B0C] font-bold' : 'text-white/60 group-hover:text-white'}`}>
                                <span className="opacity-50 mr-2 text-[9px]">{link.shortcut}</span>
                                {link.name}
                            </span>

                            {activeSection === link.target && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute inset-0 bg-[#00E5FF] rounded-full shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Hover outline */}
                            <div className="absolute inset-0 border border-transparent rounded-full group-hover:border-white/20 transition-colors duration-300"></div>
                        </button>
                    ))}

                    {/* Divider */}
                    <div className="w-[1px] h-5 bg-white/20 mx-1"></div>

                    {/* Resume Download */}
                    <a
                        href="/RenderCV_EngineeringResumes_Theme__10_.pdf"
                        download
                        className="relative px-5 py-2 text-xs font-mono tracking-widest uppercase text-[#00E5FF]/80 hover:text-[#00E5FF] transition-colors group cursor-none flex items-center gap-1.5"
                    >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 18h16" />
                        </svg>
                        <span>Resume</span>
                        <div className="absolute inset-0 border border-transparent rounded-full group-hover:border-[#00E5FF]/30 transition-colors duration-300"></div>
                    </a>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navigation;
