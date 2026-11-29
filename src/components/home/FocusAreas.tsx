'use client';

import { motion } from 'framer-motion';
import { Heart, Leaf, GraduationCap, Droplets, HeartPulse, Users, Trophy } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { staggerContainer, scaleIn } from '@/lib/animations';
import { useTranslations } from 'next-intl';

const ICONS = [Heart, Leaf, GraduationCap, Droplets, HeartPulse, Users, Trophy];

// All 7 programmes; each card links to its section on the Programs page (#p1…#p7).
export function FocusAreas({ showHeading = true }: { showHeading?: boolean }) {
    const t = useTranslations('FocusAreas');

    const focusAreas = ICONS.map((icon, i) => ({
        title: t(`area${i + 1}_title`),
        description: t(`area${i + 1}_desc`),
        icon,
        href: `/projects#p${i + 1}`,
    }));

    return (
        <section className="py-[96px] bg-[var(--color-bg-white)]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {showHeading && <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, margin: '-40px' }}
                    className="mb-[64px]"
                >
                    <span className="overline-label">{t('top_label')}</span>
                    <h2 className="h2 text-[var(--color-text-primary)] mt-2">{t('top_title')}</h2>
                </motion.div>}

                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    variants={staggerContainer}
                    className="flex flex-wrap justify-center gap-[24px] text-left"
                >
                    {focusAreas.map((area) => (
                        <motion.div key={area.href} variants={scaleIn} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
                            <Link href={area.href} className="block h-full">
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.3, ease: 'easeOut' }}
                                    className="ui-card flex flex-col items-start p-[24px] h-full group/card"
                                >
                                    <div className="w-[56px] h-[56px] rounded-[var(--radius-ui)] bg-[var(--color-primary-light)] flex items-center justify-center mb-[24px] group-hover/card:bg-[var(--color-primary-vibrant)] transition-colors duration-300">
                                        <area.icon size={28} className="text-[var(--color-primary-vibrant)] group-hover/card:text-white transition-colors duration-300" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="h4 !text-[1.125rem] mb-[8px] text-[var(--color-text-primary)]">{area.title}</h3>
                                    <p className="body-small text-[var(--color-text-secondary)]">
                                        {area.description}
                                    </p>
                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
