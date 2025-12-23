import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import '../index.css'; // Ensure global styles override where needed
import { useTranslation } from 'react-i18next';

const NewsletterSection = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        address: '',
        birthday: ''
    });
    const [phone, setPhone] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setMessage('');

        const payload = { ...formData, phone };

        try {
            const response = await fetch('http://localhost:5000/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message || 'Something went wrong');

            setStatus('success');
            setMessage(t('newsletter.success'));
            setFormData({
                email: '',
                name: '',
                address: '',
                birthday: ''
            });
            setPhone('');
        } catch (error) {
            setStatus('error');
            setMessage(error.message);
        }
    };

    return (
        <section id="subscribe" className="py-24 relative overflow-hidden bg-black flex items-center justify-center">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-crimson/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-4xl w-full px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-display font-black text-white mb-6 uppercase drop-shadow-2xl tracking-tighter">
                        {t('newsletter.title')} <span className="text-crimson">{t('newsletter.titleHighlight')}</span>
                    </h2>
                    <p className="text-gray-400 mb-12 text-lg max-w-xl mx-auto font-light tracking-wide">
                        {t('newsletter.description')}
                    </p>
                </motion.div>

                <form onSubmit={handleSubmit} className="backdrop-blur-sm bg-white/5 border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                        <div className="group/input text-left rtl:text-right">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block ml-1 group-focus-within/input:text-crimson transition-colors">{t('newsletter.name')}</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-black/50 border border-white/10 text-white px-5 py-4 rounded-lg focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/50 transition-all placeholder:text-gray-700 font-bold rtl:text-right"
                            />
                        </div>

                        <div className="group/input text-left rtl:text-right">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block ml-1 group-focus-within/input:text-crimson transition-colors">{t('newsletter.email')}</label>
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-black/50 border border-white/10 text-white px-5 py-4 rounded-lg focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/50 transition-all placeholder:text-gray-700 font-bold rtl:text-right"
                            />
                        </div>

                        <div className="group/input text-left rtl:text-right">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block ml-1 group-focus-within/input:text-crimson transition-colors">{t('newsletter.phone')}</label>
                            <div className="phone-input-container ltr">
                                <PhoneInput
                                    international
                                    defaultCountry="US"
                                    value={phone}
                                    onChange={setPhone}
                                    disabled={status === 'loading' || status === 'success'}
                                    className="bg-black/50 border border-white/10 text-white px-5 py-4 rounded-lg focus-within:border-crimson/50 focus-within:ring-1 focus-within:ring-crimson/50 transition-all font-bold w-full"
                                />
                            </div>
                        </div>

                        <div className="group/input text-left rtl:text-right">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block ml-1 group-focus-within/input:text-crimson transition-colors">{t('newsletter.birthday')}</label>
                            <input
                                type="date"
                                name="birthday"
                                value={formData.birthday}
                                onChange={handleChange}
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-black/50 border border-white/10 text-white px-5 py-4 rounded-lg focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/50 transition-all placeholder:text-gray-700 font-bold rtl:text-right"
                            />
                        </div>

                        <div className="group/input text-left rtl:text-right md:col-span-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block ml-1 group-focus-within/input:text-crimson transition-colors">{t('newsletter.address')}</label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                disabled={status === 'loading' || status === 'success'}
                                className="w-full bg-black/50 border border-white/10 text-white px-5 py-4 rounded-lg focus:outline-none focus:border-crimson/50 focus:ring-1 focus:ring-crimson/50 transition-all placeholder:text-gray-700 font-bold rtl:text-right"
                            />
                        </div>
                    </div>

                    <div className="mt-10 relative z-10">
                        <motion.button
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            disabled={status === 'loading' || status === 'success'}
                            className="w-full bg-crimson text-white px-8 py-5 font-black uppercase tracking-[0.2em] rounded-lg hover:bg-crimson-dark disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(220,20,60,0.3)] hover:shadow-[0_0_50px_rgba(220,20,60,0.6)] transition-all text-lg"
                        >
                            {status === 'loading' ? t('newsletter.processing') : t('newsletter.submit')}
                        </motion.button>
                    </div>

                    <AnimatePresence>
                        {message && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`mt-6 text-sm font-bold uppercase tracking-wider ${status === 'error' ? 'text-red-500' : 'text-green-400'
                                    }`}
                            >
                                {message}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </form>
            </div>
        </section>
    );
};

export default NewsletterSection;
