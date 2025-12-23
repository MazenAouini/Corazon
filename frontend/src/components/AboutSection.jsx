import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

const GalleryImage = ({ src, alt, spanClass = "", delay, isVideo = false }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: delay }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className={`relative group overflow-hidden rounded-md border border-white/5 ${spanClass}`}
        >
            <div className="absolute inset-0 bg-crimson/20 opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-10 pointer-events-none" />
            {isVideo ? (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                >
                    <source src={src} type="video/mp4" />
                </video>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale-50 group-hover:grayscale-0"
                />
            )}
        </motion.div>
    );
};

const AboutSection = () => {
    const { t } = useTranslation();
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

    return (
        <section id="about" className="py-32 bg-black relative overflow-hidden">
            {/* Background Details */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-crimson/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-neon-orange/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Intro Text */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-sm font-bold text-neon-red tracking-[0.3em] uppercase mb-4">{t('about.title')}</h2>
                        <h3 className="text-5xl md:text-7xl font-display font-black text-white uppercase leading-tight mb-8">
                            {t('about.title')} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">{t('about.titleHighlight')}</span>
                        </h3>
                        <p className="text-gray-400 text-lg leading-relaxed mb-6 border-l-2 border-crimson pl-6">
                            {t('about.description')}
                        </p>
                    </motion.div>

                    <div className="relative h-[400px] w-full hidden lg:block">
                        <motion.div style={{ y: y2 }} className="absolute right-10 top-0 w-64 h-80 bg-gray-800 rounded-lg overflow-hidden border border-white/10 z-20 shadow-2xl skew-y-3">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover opacity-80"
                            >
                                <source src="/the_legacy_1_crismiss.mp4" type="video/mp4" />
                            </video>
                        </motion.div>
                        <motion.div style={{ y: y1 }} className="absolute left-10 bottom-0 w-64 h-80 bg-gray-800 rounded-lg overflow-hidden border border-white/10 z-10 opacity-60 -skew-y-3">
                            <img src="/img1crismiss.jpg" className="w-full h-full object-cover" alt="Corazon Event Vibe" />
                        </motion.div>
                    </div>
                </div>

                {/* Gallery Grid (Bento/Masonry Style) */}
                <div className="mb-16 text-center">
                    <h4 className="text-2xl font-display font-black text-white uppercase tracking-widest mb-2">The Legacy</h4>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-crimson to-transparent mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 h-[800px] gap-4" ref={sectionRef}>
                    {/* Large Hero Image now Video */}
                    <GalleryImage
                        src="/vdplstn.mp4"
                        alt="Crowd Video"
                        spanClass="md:col-span-2 md:row-span-2"
                        delay={0.1}
                        isVideo={true}
                    />

                    {/* Top Right */}
                    <GalleryImage
                        src="https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=400"
                        alt="Neon"
                        spanClass="md:col-span-1 md:row-span-1"
                        delay={0.2}
                    />
                    <GalleryImage
                        src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400"
                        alt="DJ"
                        spanClass="md:col-span-1 md:row-span-1"
                        delay={0.3}
                    />

                    {/* Bottom Right - Wide */}
                    <GalleryImage
                        src="https://images.unsplash.com/photo-1506157786151-b8491531e1ec?auto=format&fit=crop&q=80&w=800"
                        alt="Vibe"
                        spanClass="md:col-span-2 md:row-span-1"
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
