import type { Metadata } from 'next';
import DonationSuccess from '@/components/donate/DonationSuccess';
import { verifyDonation } from '@/lib/flutterwave';

export const metadata: Metadata = { robots: { index: false } };

export default async function DonateSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ transaction_id?: string; tx_ref?: string }>;
}) {
    const { transaction_id, tx_ref } = await searchParams;
    return <DonationSuccess verified={await verifyDonation(transaction_id, tx_ref)} />;
}
