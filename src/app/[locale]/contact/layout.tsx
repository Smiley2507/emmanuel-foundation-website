import { metadataFor } from '@/lib/metadata';

export const generateMetadata = metadataFor('Contact', '/contact');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
