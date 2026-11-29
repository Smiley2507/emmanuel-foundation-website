import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

const BASE_URL = 'https://www.jef-foundation.org';

const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/projects', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/donate', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts: { slug: string; updatedAt: string }[] = await client
        .fetch(groq`*[_type == "blogPost" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`)
        .catch(() => []);

    const all = [
        ...routes.map((r) => ({ ...r, lastModified: undefined as string | undefined })),
        ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, changeFrequency: 'monthly' as const, lastModified: p.updatedAt })),
    ];

    return all.flatMap((r) =>
        routing.locales.map((locale) => ({
            url: `${BASE_URL}/${locale}${r.path}`,
            lastModified: r.lastModified,
            changeFrequency: r.changeFrequency,
            priority: r.priority,
            alternates: {
                languages: Object.fromEntries(routing.locales.map((l) => [l, `${BASE_URL}/${l}${r.path}`])),
            },
        }))
    );
}
