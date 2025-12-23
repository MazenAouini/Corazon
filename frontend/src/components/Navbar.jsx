import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.dir = lng === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lng;
    };

    const navLinks = [
        { key: 'home', label: 'Home' },
        { key: 'events', label: 'Calendar' },
        { key: 'about', label: 'Studio' }
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
                {/* Logo */}
                <a href="#" className="text-xl font-display font-bold uppercase tracking-tighter">
                    Corazon
                </a>

                {/* Right Actions */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className="group flex flex-col items-end gap-1.5 cursor-pointer"
                    >
                        <span className="w-8 h-[2px] bg-white transition-all group-hover:w-10"></span>
                        <span className="w-5 h-[2px] bg-white transition-all group-hover:w-10"></span>
                    </button>
                </div>
            </nav>

            {/* Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                        animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                        exit={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="fixed inset-0 bg-white text-black z-[60] flex flex-col justify-center items-center"
                    >
                        <button
                            onClick={() => setIsMenuOpen(false)}
                            className="absolute top-6 right-6 text-xl font-body font-bold"
                        >
                            CLOSE
                        </button>

                        <div className="flex flex-col items-center space-y-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.key}
                                    href={`#${link.key}`}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter hover:text-neon-red transition-colors"
                                >
                                    {t(`navbar.${link.key}`) || link.label}
                                </a>
                            ))}
                        </div>

                        <div className="absolute bottom-10 flex gap-6 text-sm font-bold uppercase tracking-widest">
                            <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'text-neon-red' : ''}>EN</button>
                            <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'text-neon-red' : ''}>FR</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
