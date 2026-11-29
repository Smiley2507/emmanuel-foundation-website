import { PageHeader } from '@/components/layout/PageHeader';
import { client } from '@/lib/sanity/client';
import { postsQuery } from '@/lib/sanity/queries';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PostCard } from '@/components/blog/PostCard';
import type { PostSummary } from '@/lib/sanity/types';
import { metadataFor } from '@/lib/metadata';

export const generateMetadata = metadataFor('Blog', '/blog');

async function getPosts(): Promise<PostSummary[]> {
    try {
        const posts = await client.fetch<PostSummary[]>(postsQuery, {}, { next: { revalidate: 60 } });
        return posts || [];
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}


export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('Blog');
    const posts = await getPosts();

    return (
        <div className="flex flex-col min-h-screen font-sans">
            <PageHeader title={t('header_title')} subtitle={t('header_subtitle')} />

            {/* Blog Grid */}
            <section className="py-48 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {posts.length === 0 ? (
                        <div className="text-center py-24">
                            <h3 className="h3 text-[var(--color-primary-vibrant)] mb-4">
                                {t('empty_title')}
                            </h3>
                            <p className="text-xl text-foreground/70">
                                {t('empty_desc')}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                            {posts.map((post) => (
                                <PostCard key={post._id} post={post} locale={locale} />
                            ))}
                        </div>
                    )}
                </div>
            </section>            
        </div>
    );
}
