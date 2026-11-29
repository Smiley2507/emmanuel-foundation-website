import { metadataFor } from '@/lib/metadata';

export const generateMetadata = metadataFor('About', '/about');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
