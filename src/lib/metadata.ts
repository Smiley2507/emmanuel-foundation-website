import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

// generateMetadata for a page whose namespace has header_title / header_subtitle messages.
export function metadataFor(namespace: string, path: string) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace });
    return pageMetadata(locale, path, t('header_title'), t('header_subtitle'));
  };
}

const OG_LOCALES: Record<string, string> = { en: 'en_US', fr: 'fr_FR', rw: 'rw_RW' };

// Per-page metadata with canonical + hreflang. openGraph is rebuilt in full because Next replaces, not merges, it.
export function pageMetadata(locale: string, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...languages, 'x-default': `/${routing.defaultLocale}${path}` },
    },
    openGraph: {
      type: 'website',
      siteName: 'Jeannine and Emmanuel Foundation',
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
      url: `/${locale}${path}`,
      title,
      description,
      images: [{ url: '/images/og-preview.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og-preview.jpg'] },
  };
}
