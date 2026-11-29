'use client';

import { PageHeader } from '@/components/layout/PageHeader';
import { motion } from 'framer-motion';
import { Heart, Handshake, Users, Mail, Phone, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const FORM_ENDPOINT = 'https://formsubmit.co/info@jef-foundation.org';
const SUBJECTS = ['donation', 'partnership', 'volunteering', 'media', 'general'];

export default function ContactPage() {
    const t = useTranslations('Contact');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const subjectRef = useRef<HTMLSelectElement>(null);

    // Preselect the subject from links like /contact?subject=volunteering (read here, not via
    // useSearchParams, so the page stays statically rendered)
    useEffect(() => {
        const requested = new URLSearchParams(window.location.search).get('subject');
        if (requested && SUBJECTS.includes(requested) && subjectRef.current) subjectRef.current.value = requested;
    }, []);

    // Submits in the background so visitors stay on the site; the form action remains the no-JS fallback.
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus('sending');
        try {
            const res = await fetch(FORM_ENDPOINT.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            const data = await res.json();
            if (!res.ok || String(data.success) !== 'true') throw new Error(data.message);
            form.reset();
            setStatus('sent');
        } catch (error) {
            console.error('Contact form error:', error);
            setStatus('error');
        }
    };
    
    const intentOptions = [
        {
            icon: Heart,
            title: t('intent1_title'),
            description: t('intent1_desc'),
        },
        {
            icon: Handshake,
            title: t('intent2_title'),
            description: t('intent2_desc'),
        },
        {
            icon: Users,
            title: t('intent3_title'),
            description: t('intent3_desc'),
        },
    ];
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader title={t('header_title')} subtitle={t('header_subtitle')} />

            {/* Intent Cards */}
            <section className="py-[96px] bg-[var(--color-bg-white)] border-b border-gray-200">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-[48px]">
                        <h2 className="h2 text-[var(--color-text-primary)]">{t('intent_title')}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
                        {intentOptions.map((option, index) => (
                            <motion.div
                                key={option.title}
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="ui-card p-[32px] text-center flex flex-col items-center hover:border-[var(--color-primary-vibrant)] transition-colors group"
                            >
                                <div className="w-[64px] h-[64px] rounded-[var(--radius-ui)] bg-[var(--color-primary-light)] flex items-center justify-center text-[var(--color-primary-vibrant)] mb-[24px] group-hover:bg-[var(--color-primary-vibrant)] group-hover:text-white transition-colors duration-300">
                                    <option.icon size={28} />
                                </div>
                                <h3 className="h4 text-[var(--color-text-primary)] mb-[12px]">{option.title}</h3>
                                <p className="body-base text-[var(--color-text-secondary)]">{option.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Info Split */}
            <section className="bg-[var(--color-bg-light)] border-b border-gray-200">
                <div className="flex flex-col lg:flex-row">
                    
                    {/* Left: Contact Info */}
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-[24px] lg:p-[80px]">
                        <div className="max-w-[500px] w-full space-y-[48px]">
                            <motion.div
                                initial={{ x: -30, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <span className="overline-label">{t('info_label')}</span>
                                <h2 className="h2 text-[var(--color-text-primary)] mt-2 mb-[24px]">{t('info_title')}</h2>
                                <p className="body-large text-[var(--color-text-secondary)]">
                                    {t('info_desc')}
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ x: -30, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="space-y-[32px]"
                            >
                                <div className="flex items-start space-x-[24px]">
                                    <div className="w-[48px] h-[48px] rounded-full bg-white shadow-sm flex items-center justify-center text-[var(--color-primary)] shrink-0 border border-gray-100">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <span className="overline-label mb-[4px] block">{t('info_email')}</span>
                                        <a href="mailto:info@jef-foundation.org" className="text-[18px] font-medium text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors">
                                            info@jef-foundation.org
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-[24px]">
                                    <div className="w-[48px] h-[48px] rounded-full bg-white shadow-sm flex items-center justify-center text-[var(--color-primary)] shrink-0 border border-gray-100">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <span className="overline-label mb-[4px] block">{t('info_phone')}</span>
                                        <a href="tel:+250788655112" className="text-[18px] font-medium text-[var(--color-text-primary)] hover:text-[var(--color-primary)] transition-colors">
                                            +250 788 655 112
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-[24px]">
                                    <div className="w-[48px] h-[48px] rounded-full bg-white shadow-sm flex items-center justify-center text-[var(--color-primary)] shrink-0 border border-gray-100">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <span className="overline-label mb-[4px] block">{t('info_location')}</span>
                                        <span className="text-[18px] font-medium text-[var(--color-text-primary)]">
                                            {t('info_location_val')}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="w-full lg:w-1/2 bg-white flex items-center justify-center p-[24px] lg:p-[80px] border-l border-gray-100">
                        <motion.div
                            initial={{ x: 30, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="w-full max-w-[500px]"
                        >
                            <form action={FORM_ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-[32px]">
                                {/* FormSubmit Configuration */}
                                <input type="hidden" name="_subject" value="New Contact Form Submission - JEF Rwanda" />
                                <input type="hidden" name="_template" value="table" />
                                <input type="hidden" name="_honey" style={{ display: 'none' }} />
                                
                                <div>
                                    <label htmlFor="fullname" className="overline-label mb-[12px] block">{t('form_name')}</label>
                                    <input
                                        type="text"
                                        id="fullname"
                                        name="name"
                                        className="input-field"
                                        placeholder={t('form_name_ph')}
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="overline-label mb-[12px] block">{t('form_email')}</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="input-field"
                                        placeholder={t('form_email_ph')}
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="overline-label mb-[12px] block">{t('form_subject')}</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        ref={subjectRef}
                                        className="input-field appearance-none cursor-pointer"
                                        required
                                    >
                                        <option value="">{t('form_subject_ph')}</option>
                                        <option value="donation">{t('form_subject_opt1')}</option>
                                        <option value="partnership">{t('form_subject_opt2')}</option>
                                        <option value="volunteering">{t('form_subject_opt3')}</option>
                                        <option value="media">{t('form_subject_opt4')}</option>
                                        <option value="general">{t('form_subject_opt5')}</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="overline-label mb-[12px] block">{t('form_message')}</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        className="input-field h-[160px] resize-none"
                                        placeholder={t('form_message_ph')}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="btn-primary w-full disabled:opacity-60 disabled:cursor-wait"
                                >
                                    {status === 'sending' ? t('form_sending') : t('form_btn')}
                                </button>
                                <p role="status" aria-live="polite" className={status === 'error' ? 'text-red-700 font-medium' : 'text-green-700 font-medium'}>
                                    {status === 'sent' && t('form_sent')}
                                    {status === 'error' && t('form_error')}
                                </p>
                            </form>
                        </motion.div>
                    </div>

                </div>
            </section>
        </div>
    );
}
