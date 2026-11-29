import { metadataFor } from '@/lib/metadata';

export const generateMetadata = metadataFor('Projects', '/projects');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
