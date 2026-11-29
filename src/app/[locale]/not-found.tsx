import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Link } from '@/lib/navigation';

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('NotFound');
    return { title: t('title'), robots: { index: false } };
}

export default function NotFound() {
    const t = useTranslations('NotFound');
    return (
        <section className="min-h-[70vh] flex items-center justify-center bg-[var(--color-bg-light)] pt-[140px] pb-[80px] px-[24px]">
            <div className="max-w-[600px] text-center space-y-[20px]">
                <p className="overline-label">404</p>
                <h1 className="h2 text-[var(--color-text-primary)]">{t('title')}</h1>
                <p className="body-large text-[var(--color-text-secondary)]">{t('desc')}</p>
                <Link href="/" className="btn-primary inline-flex px-[32px] mt-[12px]">
                    {t('back')}
                </Link>
            </div>
        </section>
    );
}
