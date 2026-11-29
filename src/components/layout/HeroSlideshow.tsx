'use client';

import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { staggerContainer, fadeUp } from '@/lib/animations';
import { useTranslations } from 'next-intl';
import { useState, useEffect, useCallback } from 'react';

const SLIDES = [
    {
        src: '/images/hero-staff-team.jpg',
    },
    {
        src: '/images/hero-youth-football.jpg',
    },
    {
        src: '/images/hero-tournament.jpg',
    },
    {
        src: '/images/hero-award-ceremony.jpg',
    },
    {
        src: '/images/hero-youth-goal.jpg',
    },
];

const SLIDE_DURATION = 6000; // ms per slide

export default function HeroSlideshow() {
    const t = useTranslations('Hero');
    const a = useTranslations('A11y');
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const reduceMotion = useReducedMotion();
    const isAutoPlaying = !paused && !reduceMotion;

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, []);

    const prev = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

    // Restarts on every slide change, so manual navigation gets a full slide duration
    useEffect(() => {
        if (!isAutoPlaying) return;
        const timer = setTimeout(next, SLIDE_DURATION);
        return () => clearTimeout(timer);
    }, [current, isAutoPlaying, next]);

    return (
        <section className="relative min-h-[100dvh] md:min-h-[90vh] w-full overflow-hidden flex items-center pt-28 pb-20">

            {/* Slides */}
            <AnimatePresence initial={false}>
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: 'easeOut' }}
                    className="absolute inset-0"
                >
                    <Image
                        fill
                        sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
                        preload
                        src={SLIDES[current].src}
                        alt={a(`hero_alt_${current + 1}`)}
                        className="h-full w-full object-cover"
                    />
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.1) 100%)' }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Hero text content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="flex flex-col items-start w-full max-w-[640px]"
                >
                    <motion.span
                        variants={fadeUp}
                        className="text-[10px] sm:text-[12px] font-bold tracking-[0.15em] uppercase mb-[8px] sm:mb-[12px] text-white/90"
                    >
                        {t('subtitle')}
                    </motion.span>

                    <motion.h1 variants={fadeUp} className="h2 text-white mb-4 sm:mb-6 max-w-[580px] text-balance">
                        {t('title')}
                    </motion.h1>

                    <motion.p variants={fadeUp} className="text-[16px] sm:text-[18px] text-white/85 font-sans leading-relaxed mb-8 sm:mb-10 text-balance">
                        {t('description')}
                    </motion.p>

                    <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                        <Link href="/donate" className="btn-inverse w-full sm:w-auto !text-[15px]">
                            {t('btn_donate')}
                        </Link>
                        <Link href="/projects" className="btn-ghost !border-white !text-white hover:!bg-white hover:!text-[var(--color-primary)] w-full sm:w-auto !text-[15px]">
                            {t('btn_work')}
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Prev / Next arrows */}
            <button
                type="button"
                aria-label={a('prev_slide')}
                onClick={prev}
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 hidden sm:flex items-center justify-center text-white transition-all duration-200"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                type="button"
                aria-label={a('next_slide')}
                onClick={next}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 hidden sm:flex items-center justify-center text-white transition-all duration-200"
            >
                <ChevronRight size={20} />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0">
                {SLIDES.map((_, i) => (
                    <button
                        key={i}
                        type="button"
                        aria-label={a('go_to_slide', { n: i + 1 })}
                        aria-current={i === current ? 'true' : undefined}
                        onClick={() => setCurrent(i)}
                        className="group p-2"
                    >
                        <span
                            className={`block transition-all duration-300 rounded-full ${
                                i === current
                                    ? 'w-6 h-2 bg-white'
                                    : 'w-2 h-2 bg-white/40 group-hover:bg-white/70'
                            }`}
                        />
                    </button>
                ))}
                {!reduceMotion && (
                    <button
                        type="button"
                        aria-label={a(paused ? 'play_slideshow' : 'pause_slideshow')}
                        onClick={() => setPaused((p) => !p)}
                        className="ml-1 w-8 h-8 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white/15 transition-colors"
                    >
                        {paused ? <Play size={14} /> : <Pause size={14} />}
                    </button>
                )}
            </div>

            {/* Progress bar */}
            {isAutoPlaying && (
                <div className="absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-white/10">
                    <motion.div
                        key={`progress-${current}`}
                        className="h-full bg-white/50"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                    />
                </div>
            )}

            {/* Scroll cue */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-white/60"
                >
                    <ArrowDown size={24} />
                </motion.div>
            </div>

        </section>
    );
}
