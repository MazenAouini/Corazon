import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const EventItem = ({ event, index, setHoveredEvent }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setHoveredEvent(event)}
            onMouseLeave={() => setHoveredEvent(null)}
            className="group relative border-t border-b border-white/10 py-10 cursor-pointer hover:bg-white/5 transition-colors"
        >
            <div className="max-w-[90vw] mx-auto flex flex-col md:flex-row justify-between md:items-center px-4">
                <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                    <span className="text-sm font-mono text-gray-500">0{index + 1}</span>
                    <h3 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter text-gray-300 group-hover:text-white transition-colors group-hover:translate-x-4 duration-500">
                        {event.name}
                    </h3>
                </div>

                <div className="mt-4 md:mt-0 flex items-center gap-8 text-sm font-mono text-gray-400">
                    <span>{event.date}</span>
                    <span className="w-1 h-1 bg-red-600 rounded-full"></span>
                    <span>{event.location}</span>
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const EventsSection = () => {
    const { t } = useTranslation();
    const [hoveredEvent, setHoveredEvent] = useState(null);

    const upcomingEvents = [
        { id: 1, name: "Electric Stadium", date: "Dec 31", location: "Grand Arena" },
        { id: 2, name: "Midnight Pulse", date: "Jan 15", location: "Club Void" },
        { id: 3, name: "Red Horizon", date: "Feb 02", location: "Rooftop X" },
        { id: 4, name: "Velvet Underground", date: "Feb 14", location: "The Basement" },
        { id: 5, name: "Neon Nights", date: "Mar 01", location: "Sky Bar" }
    ];

    return (
        <section id="events" className="relative bg-[#0a0a0a] py-32 min-h-screen z-20">
            {/* Header */}
            <div className="max-w-[90vw] mx-auto px-4 mb-20 flex items-end justify-between">
                <h2 className="text-sm font-mono uppercase tracking-widest text-gray-500">
                    Upcoming / Curated
                </h2>
                <div className="hidden md:block text-sm font-mono text-gray-500">
                    SCROLL TO EXPLORE
                </div>
            </div>

            {/* List */}
            <div className="w-full">
                {upcomingEvents.map((event, index) => (
                    <EventItem
                        key={event.id}
                        event={event}
                        index={index}
                        setHoveredEvent={setHoveredEvent}
                    />
                ))}
            </div>

            {/* Hover Image Reveal */}
            <AnimatePresence>
                {hoveredEvent && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                        className="pointer-events-none fixed top-1/2 right-[10%] -translate-y-1/2 w-[400px] h-[500px] bg-red-600 z-30 hidden lg:flex items-center justify-center overflow-hidden"
                    >
                        {/* Placeholder for dynamic image */}
                        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                            <div className="text-center p-8 bg-black/50 w-full h-full flex flex-col items-center justify-center">
                                <h4 className="text-4xl font-display font-bold uppercase text-transparent stroke-text text-outline-white">
                                    {hoveredEvent.name}
                                </h4>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default EventsSection;
