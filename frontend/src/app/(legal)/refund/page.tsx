import type { Metadata } from 'next';
import LegalDraft from '@/components/LegalDraft';

export const metadata: Metadata = { title: 'Refunds and cancellation' };

export default function Page() {
  return (
    <LegalDraft title="Refunds and cancellation">
      <h2>Policy not yet published</h2>
      <p>The refund and cancellation terms for programme, course and mentorship payments have not been set. Do not take payments until this page is complete.</p>
      <h2>To be completed</h2>
      <ul><li>When a refund is available and the time limit to ask for it.</li><li>How duplicate or failed payments are handled.</li><li>How crypto (USDT) payments are treated. A transfer cannot be reversed on the network.</li><li>Who to contact and how long a refund takes.</li></ul>
    </LegalDraft>
  );
}
