import type { Metadata } from 'next';
import LegalDraft from '@/components/LegalDraft';

export const metadata: Metadata = { title: 'Privacy policy' };

export default function Page() {
  return (
    <LegalDraft title="Privacy policy">
      <h2>What we collect</h2>
      <ul><li>Account details: name, email, phone number and a hashed password.</li><li>Webinar registrations: name, email, phone number and country.</li><li>Learning records: task submissions, reading and lesson progress, enrolments.</li><li>Payments: order and payment references. Mentorship payments also store the amount, date, transaction hash and the screenshot you upload.</li><li>If you link Telegram: your Telegram account identifier.</li></ul>
      <h2>How we use it</h2>
      <p>To run your account, check access to books and courses, verify payments and contact you about what you signed up for. The reader shows a watermark that identifies the signed-in account.</p>
      <h2>Who processes it</h2>
      <p>Hosting and database providers, file storage, Razorpay for card and UPI payments, Vimeo for lesson video and Telegram for channel membership. Each applies its own policy.</p>
      <h2>Your browser</h2>
      <p>Your sign-in token is kept in your browser's local storage until you log out or it expires.</p>
      <h2>To be completed</h2>
      <p>Retention periods, how to request deletion or a copy of your data, the legal entity and a contact address.</p>
    </LegalDraft>
  );
}
