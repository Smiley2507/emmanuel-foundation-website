import { metadataFor } from '@/lib/metadata';

export const generateMetadata = metadataFor('Donate', '/donate');

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
