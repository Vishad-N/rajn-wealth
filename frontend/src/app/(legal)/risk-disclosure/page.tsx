import type { Metadata } from 'next';
import LegalDraft from '@/components/LegalDraft';

export const metadata: Metadata = { title: 'Risk disclosure' };

export default function Page() {
  return (
    <LegalDraft title="Risk disclosure">
      <h2>High risk of loss</h2>
      <p>Trading foreign exchange on margin carries a high risk of loss and is not suitable for everyone. You can lose all of your money, and with some brokers more than you deposit.</p>
      <h2>Stops are not guarantees</h2>
      <p>A stop loss may fill at a worse price than you set, especially in fast markets or after a gap.</p>
      <h2>No promises</h2>
      <p>No return is guaranteed. Past results, shared screenshots and individual reviews do not predict your results.</p>
      <h2>Local law</h2>
      <p>Rules differ by country. In India, residents may trade forex only with authorised persons and on authorised platforms or recognised exchanges, for permitted purposes. Check what applies to you before trading.</p>
    </LegalDraft>
  );
}
