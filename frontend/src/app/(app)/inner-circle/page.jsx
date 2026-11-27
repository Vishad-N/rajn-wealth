'use client';
import Link from 'next/link';
import Disclaimer from '@/features/components/Disclaimer.jsx';
import OfferClock from '@/features/components/OfferClock.jsx';
import { formatUsd, usePricing } from '@/features/context/PricingContext.jsx';

export default function InnerCircle() {
  const { club } = usePricing();
  return (
    <section className="page page-narrow">
      <header>
        <span className="label">Inner Circle</span>
        <h1 className="h-l">One to one, <span className="hl">by approval.</span></h1>
        <p className="rd-lead">Membership starts when the team approves a mentorship payment. It opens Inner Circle books and the courses marked for members.</p>
      </header>
      <div className="rd-card">
        {club.price > 0 ? (
          <>
            <p className="price">{formatUsd(club.price)}{club.listPrice > club.price && <s>{formatUsd(club.listPrice)}</s>}</p>
            {club.offer?.endsAt && <OfferClock endsAt={club.offer.endsAt} prefix="Offer ends" />}
            <Link className="btn btn-lime" href="/mentorship">Go to payment</Link>
            <p className="rd-note">The amount to send is the one shown on the payment page.</p>
          </>
        ) : (
          <p>Membership is not open yet. Please check back.</p>
        )}
      </div>
      <p className="rd-note">No return is promised. Read the <Link href="/refund">refund policy</Link> and <Link href="/risk-disclosure">risk disclosure</Link> before paying.</p>
      <Disclaimer />
    </section>
  );
}
