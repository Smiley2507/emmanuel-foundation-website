import type { Metadata } from "next";
import { Fraunces, DM_Sans } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/metadata';
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { MotionConfig } from 'framer-motion';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'Jeannine and Emmanuel Foundation',
  alternateName: 'JEF',
  url: 'https://www.jef-foundation.org',
  logo: 'https://www.jef-foundation.org/logov3-black.png',
  email: 'info@jef-foundation.org',
  telephone: '+250788655112',
  address: { '@type': 'PostalAddress', addressLocality: 'Kigali', addressCountry: 'RW' },
  sameAs: [
    'https://www.facebook.com/jefoundationorg',
    'https://www.instagram.com/jefoundationorg/',
    'https://www.linkedin.com/company/jefoundationorg/',
    'https://www.youtube.com/@jefoundationorg',
    'https://x.com/jefoundationorg',
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });
  const hero = await getTranslations({ locale, namespace: 'Hero' });
  return {
    ...pageMetadata(locale, '', `${t('title')} | JEF Rwanda`, hero('description')),
    metadataBase: new URL('https://www.jef-foundation.org'),
    title: { default: `${t('title')} | JEF Rwanda`, template: '%s | JEF Rwanda' },
    keywords: [
      'Jeannine and Emmanuel Foundation',
      'JEF Rwanda',
      'Rwanda NGO',
      'community development Rwanda',
      'environmental conservation Rwanda',
      'nonprofit Rwanda',
      'Rusizi District',
      'youth empowerment Rwanda',
    ],
    authors: [{ name: 'Jeannine and Emmanuel Foundation', url: 'https://www.jef-foundation.org' }],
    creator: 'Jeannine and Emmanuel Foundation',
    publisher: 'Jeannine and Emmanuel Foundation',
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const params = await props.params;
  const locale = params.locale;

  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const a = await getTranslations('A11y');

  return (
    <html lang={locale} className={`${fraunces.variable} ${dmSans.variable}`}>
      <body
        className="antialiased bg-[var(--color-bg-white)] text-[var(--color-text-primary)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-[var(--color-primary)] focus:px-4 focus:py-2 focus:rounded-[var(--radius-ui)] focus:shadow-lg"
        >
          {a('skip_to_content')}
        </a>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionConfig reducedMotion="user">
            <Header />
            <main id="main-content" className="min-h-screen">
              {props.children}
            </main>
            <Footer />
          </MotionConfig>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
