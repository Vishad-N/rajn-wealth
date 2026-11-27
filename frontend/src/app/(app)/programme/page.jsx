'use client';
import Disclaimer from '@/features/components/Disclaimer.jsx';
import EnrollButton from '@/features/components/EnrollButton.jsx';
import OfferClock from '@/features/components/OfferClock.jsx';
import { formatInr, usePricing } from '@/features/context/PricingContext.jsx';

export default function Programme() {
  const { invitation } = usePricing();
  const paid = invitation.price > 0;
  return (
    <section className="page page-narrow">
      <header>
        <span className="label">Programme</span>
        <h1 className="h-l">Learn the <span className="hl">full routine.</span></h1>
        <p className="rd-lead">Enrolment opens the courses included in the programme. Free requests are approved by the team; paid enrolment is confirmed by the payment provider.</p>
      </header>
      <div className="rd-card">
        <p className="price">
          {paid ? formatInr(invitation.price) : 'Free'}
          {invitation.listPrice > invitation.price && <s>{formatInr(invitation.listPrice)}</s>}
        </p>
        {invitation.offer?.endsAt && <OfferClock endsAt={invitation.offer.endsAt} prefix="Offer ends" />}
        <EnrollButton>Enrol</EnrollButton>
      </div>
      <Disclaimer />
    </section>
  );
}
