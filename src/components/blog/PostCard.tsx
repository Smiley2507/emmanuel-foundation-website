import Image from 'next/image';
import { Calendar } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { getImageUrl } from '@/lib/sanity/image';
import { formatDate } from '@/lib/utils';
import type { PostSummary } from '@/lib/sanity/types';

const EXCERPT_LENGTH = 150;

// One card for the blog list, the home preview and related posts.
export function PostCard({ post, locale, fallbackExcerpt }: { post: PostSummary; locale: string; fallbackExcerpt?: string }) {
    const excerpt =
        post.excerpt ||
        (post.bodyText && post.bodyText.length > EXCERPT_LENGTH ? `${post.bodyText.slice(0, EXCERPT_LENGTH)}…` : post.bodyText) ||
        fallbackExcerpt;

    return (
        <article className="ui-card h-full group">
            <Link href={`/blog/${post.slug.current}`} className="flex flex-col h-full">
                <div className="relative aspect-[16/9] overflow-hidden">
                    {post.mainImage?.asset ? (
                        <Image
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            src={getImageUrl(post.mainImage, 800)}
                            alt={post.mainImage.alt || post.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full bg-[var(--color-primary-light)]" />
                    )}
                </div>

                <div className="p-[24px] flex flex-col flex-grow">
                    {post.categories?.[0] && (
                        <div className="mb-[12px]">
                            <span className="overline-label !mb-0 !text-[11px] !text-[var(--color-primary-vibrant)]">
                                {post.categories[0].title}
                            </span>
                        </div>
                    )}
                    <h3 className="h4 text-[var(--color-text-primary)] mb-[16px] group-hover:text-[var(--color-primary-vibrant)] transition-colors">
                        {post.title}
                    </h3>

                    {excerpt && (
                        <p className="body-base text-[var(--color-text-secondary)] mb-[24px] flex-grow line-clamp-3">
                            {excerpt}
                        </p>
                    )}

                    <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-secondary)] mt-auto pt-[16px] border-t border-gray-100">
                        <Calendar size={14} className="opacity-60" />
                        <span>{formatDate(post.publishedAt, locale)}</span>
                    </div>
                </div>
            </Link>
        </article>
    );
}
