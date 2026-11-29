import type { PortableTextBlock } from '@portabletext/react';

// Shapes returned by the GROQ queries in ./queries.ts (keep in sync).
export interface SanityImage {
    asset?: { _id: string; url: string };
    alt?: string;
}

export interface Category {
    title: string;
    slug: { current: string };
    color?: string;
}

export interface PostSummary {
    _id: string;
    title: string;
    slug: { current: string };
    publishedAt: string;
    excerpt?: string;
    bodyText?: string;
    mainImage?: SanityImage;
    categories?: Category[];
}

export interface Post extends PostSummary {
    body?: PortableTextBlock[];
    author?: { name: string; bio?: string };
}
