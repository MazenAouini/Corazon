import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-white text-black py-24 px-6 relative overflow-hidden">
            <div className="max-w-[90vw] mx-auto">
                {/* Big Type Link */}
                <div className="flex flex-col items-start mb-24">
                    <h2 className="text-[10vw] leading-[0.8] font-display font-black uppercase tracking-tighter mb-8">
                        Let's <br />
                        <span className="text-neon-red">Collaborate</span>
                    </h2>
                    <a href="mailto:hello@corazon.com" className="text-xl md:text-2xl font-mono underline hover:no-underline hover:bg-black hover:text-white transition-all px-2 py-1">
                        hello@corazon.com
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-black/10 pt-12">
                    <div>
                        <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Socials</h4>
                        <ul className="space-y-2 text-sm font-mono text-gray-600">
                            <li><a href="#" className="hover:text-neon-red">Instagram</a></li>
                            <li><a href="#" className="hover:text-neon-red">Twitter</a></li>
                            <li><a href="#" className="hover:text-neon-red">LinkedIn</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold uppercase tracking-widest mb-6 text-sm">Sitemap</h4>
                        <ul className="space-y-2 text-sm font-mono text-gray-600">
                            <li><a href="#home" className="hover:text-neon-red">Home</a></li>
                            <li><a href="#events" className="hover:text-neon-red">Events</a></li>
                            <li><a href="#about" className="hover:text-neon-red">Studio</a></li>
                        </ul>
                    </div>
                    <div className="col-span-2 md:col-span-2 flex flex-col items-end justify-between">
                        <button className="px-8 py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-neon-red transition-colors w-full md:w-auto">
                            Get Tickets
                        </button>
                    </div>
                </div>

                <div className="mt-24 flex justify-between items-end border-t border-black/10 pt-6">
                    <p className="text-xs font-mono text-gray-500">
                        © {new Date().getFullYear()} CORAZON EVENTS.
                    </p>
                    <p className="text-[10vw] font-display font-black leading-none opacity-5 select-none pointer-events-none absolute bottom-0 right-0 translate-y-1/3">
                        CORAZON
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
