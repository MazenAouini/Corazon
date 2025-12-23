import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section id="home" className="relative h-screen w-full bg-black text-white overflow-hidden flex flex-col justify-center px-6">

            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-60"
                >
                    <source src="/motion2Fast_Dynamic_night_event_video_saturated_with_vibrant_r_0.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-crimson/20 mix-blend-overlay"></div>
            </div>

            <div className="relative z-10 max-w-[90vw]">
                {/* Massive Typography */}
                <motion.h1
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[12vw] leading-[0.85] font-display font-black uppercase tracking-tighter"
                >
                    NIGHT <br />
                    <span className="text-transparent stroke-text text-outline-white hover:text-white transition-colors duration-500">LIFE</span> <br />
                    REBORN
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex items-center gap-8"
                >
                    <a href="#events" className="group flex items-center gap-4 text-xl font-bold uppercase tracking-widest">
                        <span className="w-12 h-[1px] bg-white group-hover:w-24 transition-all duration-500"></span>
                        Enter the Void
                    </a>
                </motion.div>
            </div>

            {/* Custom Footer in Hero */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end border-t border-white/20 pt-6">
                <div className="text-sm font-mono opacity-60">
                    EST 2024
                </div>
                <div className="hidden md:block text-xs font-mono max-w-xs opacity-60">
                    CURATED EXPERIENCES FOR THE MODERN AVANT-GARDE.
                </div>
            </div>
        </section>
    );
};

export default Hero;
