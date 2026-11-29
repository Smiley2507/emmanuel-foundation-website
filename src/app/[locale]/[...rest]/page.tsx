import { notFound } from 'next/navigation';

// Sends unknown localized URLs to [locale]/not-found.tsx instead of Next's default 404.
export default function CatchAll() {
    notFound();
}
