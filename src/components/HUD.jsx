import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HUD = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-[100] h-full w-full overflow-hidden">
            {/* Top Left: Name */}
            <motion.div
                className="absolute top-6 left-6 flex items-center gap-2 text-xs font-mono font-bold tracking-[0.2em] text-[#00E5FF]/80"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full animate-pulse"></div>
                <span>PEDDISETTY AKHIL</span>
            </motion.div>

            {/* Top Right: Clock */}
            <motion.div
                className="absolute top-6 right-6 font-mono text-[10px] tracking-widest text-white/30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <span>{time.toLocaleTimeString()}</span>
            </motion.div>

            {/* Corner Brackets */}
            <div className="absolute top-4 left-4 h-3 w-3 border-l border-t border-white/10"></div>
            <div className="absolute top-4 right-4 h-3 w-3 border-r border-t border-white/10"></div>
            <div className="absolute bottom-4 left-4 h-3 w-3 border-l border-b border-white/10"></div>
            <div className="absolute bottom-4 right-4 h-3 w-3 border-r border-b border-white/10"></div>
        </div>
    );
};

export default HUD;
