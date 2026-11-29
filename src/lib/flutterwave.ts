import 'server-only';

// Confirms with Flutterwave that a donation really succeeded; the browser callback alone can be forged.
export async function verifyDonation(transactionId?: string, txRef?: string): Promise<boolean> {
  if (!transactionId || !/^\d+$/.test(transactionId) || !txRef?.startsWith('EF-')) return false;

  try {
    const res = await fetch(`https://api.flutterwave.com/v3/transactions/${transactionId}/verify`, {
      headers: { Authorization: `Bearer ${process.env.FLW_SECRET_KEY}` },
      cache: 'no-store',
    });
    const { status, data } = await res.json();
    return (
      status === 'success' &&
      data?.status === 'successful' &&
      data.currency === 'RWF' &&
      data.tx_ref === txRef
    );
  } catch (error) {
    console.error('Flutterwave verification error:', error);
    return false;
  }
}
