import type { Metadata } from 'next';
import LegalDraft from '@/components/LegalDraft';

export const metadata: Metadata = { title: 'Terms of service' };

export default function Page() {
  return (
    <LegalDraft title="Terms of service">
      <h2>Education only</h2>
      <p>Rajn Wealth provides general education. Nothing here is financial, investment or trading advice, a recommendation or an offer to manage money.</p>
      <h2>Your account</h2>
      <p>Keep your password private. You are responsible for activity under your account. Access to books and courses is personal and cannot be shared.</p>
      <h2>Content</h2>
      <p>Do not copy, record, redistribute or resell books, videos or other material.</p>
      <h2>Practice tools</h2>
      <p>The trade planner and simulators use simulated prices and leave out slippage, gaps, swaps and commission. Calculator results depend on what you enter. Check them with your broker.</p>
      <h2>To be completed</h2>
      <p>Legal entity, governing law, liability, suspension and how changes to these terms are announced.</p>
    </LegalDraft>
  );
}
