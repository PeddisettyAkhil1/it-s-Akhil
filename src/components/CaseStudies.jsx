import React from 'react';
import { ExternalLink } from 'lucide-react';

// Project data (unchanged)
const projects = [
    {
        id: 'jobportal',
        title: 'Job Portal',
        year: '2025',
        type: 'Full Stack',
        description: 'A responsive job search platform built with React.js. Features high-speed filtering, React Router navigation, and Axios-powered API data fetching.',
        tools: ['React.js', 'React Router', 'Axios', 'REST API'],
    },
    {
        id: 'milli',
        title: 'Milli Studios — Logo',
        year: '2025',
        type: 'Design',
        description: 'Brand identity and logo design for Milli Studios, a creative production company. Visual guidelines, typography, and a premium identity system built in Figma.',
        tools: ['Figma', 'UI Design', 'Branding'],
    },
    {
        id: 'foodorder',
        title: 'Food Ordering Platform',
        year: '2025',
        type: 'Full Stack',
        description: 'End-to-end food ordering platform with a ReactJS frontend, Node.js backend, SQL database, user authentication, and real-time order tracking.',
        tools: ['React.js', 'Node.js', 'SQL', 'Authentication'],
    },
    {
        id: 'figmaprojects',
        title: 'UI/UX Design Systems',
        year: '2024–2025',
        type: 'UI/UX',
        description: 'High-fidelity Figma prototypes for 4 platforms: Music Streaming, Food Delivery, Voting System, and Library Management. Focused on user flows, wireframing, and scalable design systems.',
        tools: ['Figma', 'Wireframing', 'User Flows', 'Prototyping'],
        link: 'https://www.figma.com/design/XuXUKF2ENEBAA3JTRBSXUT/Untitled?node-id=0-1&t=W90MaTDRsdFthKHc-1',
        linkLabel: 'View on Figma',
    },
    {
        id: 'films',
        title: 'Cinematic Productions',
        year: '2023–2025',
        type: 'Film',
        description: 'Directed short film "Nija Chitram" from script to screen. Assistant Director for "Sagipoo" (original song) and "Parichayamilla" (cover). Managed cinematography, scene blocking, and post-production.',
        tools: ['Direction', 'Cinematography', 'Video Editing', 'Post-Production'],
    },
];

// Simple responsive grid layout – no animations, instant rendering
const CaseStudies = () => {
    return (
        <section id="projects" className="relative min-h-screen pt-10 pb-24 flex flex-col items-center">
            <div className="container mx-auto w-full max-w-6xl px-4">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="h-px w-8 bg-white/40" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Projects</h2>
                </div>

                {/* Grid of project cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map(project => (
                        <div key={project.id} className="bg-[#0D1117] border border-white/10 rounded-2xl p-6 flex flex-col justify-between">
                            {/* Type badge + year */}
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/20 text-white/60 bg-white/5 uppercase tracking-widest">
                                    {project.type}
                                </span>
                                <span className="text-xs font-mono text-white/30">{project.year}</span>
                            </div>
                            {/* Title */}
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
                            {/* Description */}
                            <p className="text-sm md:text-base text-white/70 mb-4 flex-grow">
                                {project.description}
                            </p>
                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tools.map(tool => (
                                    <span key={tool} className="px-2 py-1 text-xs font-mono text-white/60 border border-white/10 rounded bg-black/50">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                            {/* Link button */}
                            {project.link ? (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black font-semibold rounded hover:bg-white/90 transition-colors"
                                >
                                    <ExternalLink size={14} />
                                    {project.linkLabel}
                                </a>
                            ) : (
                                <span className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 text-white/30 font-semibold rounded cursor-not-allowed">
                                    No live link yet
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
