'use client';

import { motion } from 'framer-motion';
import { Link } from '@/lib/navigation';
import { staggerContainer, fadeUp } from '@/lib/animations';
import { useLocale, useTranslations } from 'next-intl';
import { PostCard } from '@/components/blog/PostCard';
import type { PostSummary } from '@/lib/sanity/types';

export function BlogPreview({ posts }: { posts: PostSummary[] }) {
    const t = useTranslations('BlogPreview');
    const locale = useLocale();

    if (posts.length === 0) return null;

    return (
        <section className="py-[96px] bg-[var(--color-bg-white)]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px] mb-[64px]">
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="overline-label">{t('label')}</span>
                        <h2 className="h2 text-[var(--color-text-primary)] mt-2">
                            {t('title')}
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/blog" className="btn-ghost">
                            {t('btn_view')}
                        </Link>
                    </motion.div>
                </div>

                {/* Grid */}
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]"
                >
                    {posts.map((post) => (
                        <motion.div key={post._id} variants={fadeUp} className="h-full">
                            <PostCard post={post} locale={locale} fallbackExcerpt={t('default_excerpt')} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
