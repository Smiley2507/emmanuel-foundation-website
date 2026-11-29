'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    const t = useTranslations('Error');
    useEffect(() => console.error(error), [error]);
    return (
        <section className="min-h-[70vh] flex items-center justify-center bg-[var(--color-bg-light)] pt-[140px] pb-[80px] px-[24px]">
            <div className="max-w-[600px] text-center space-y-[20px]">
                <h1 className="h2 text-[var(--color-text-primary)]">{t('title')}</h1>
                <p className="body-large text-[var(--color-text-secondary)]">{t('desc')}</p>
                <button type="button" onClick={reset} className="btn-primary inline-flex px-[32px] mt-[12px]">
                    {t('retry')}
                </button>
            </div>
        </section>
    );
}
