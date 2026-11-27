'use client';
import { type FormEvent, useRef, useState } from 'react';
import { SITE } from '@/config/site';

type Field = 'name' | 'email' | 'message';

const channels = [
  SITE.whatsapp && ['WhatsApp', `https://wa.me/${SITE.whatsapp}`],
  SITE.telegram && ['Telegram', SITE.telegram],
].filter(Boolean) as [string, string][];

const INTRO = SITE.contactEmail
  ? 'This opens a ready-written message in your email app. Nothing is sent until you send it there.'
  : channels.length
    ? 'Email is not set up yet. Use one of the links on this page.'
    : 'Contact details are not set up yet, so this form cannot send anything.';

/** There is no message endpoint on the API (as in strata), so the form never claims to have sent anything. */
export default function Contact() {
  const [invalid, setInvalid] = useState<Field | null>(null);
  const [message, setMessage] = useState(INTRO);
  const form = useRef<HTMLFormElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const read = (key: Field) => String(values.get(key) ?? '').trim();
    const bad: Field | null = !read('name') ? 'name' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(read('email')) ? 'email' : !read('message') ? 'message' : null;
    setInvalid(bad);
    if (bad) {
      setMessage(bad === 'email' ? 'Enter a full email address, such as you@example.com.' : `Add your ${bad}.`);
      form.current?.querySelector<HTMLElement>(`[name="${bad}"]`)?.focus();
      return;
    }
    if (!SITE.contactEmail) {
      setMessage(INTRO);
      return;
    }
    const subject = encodeURIComponent(`Message from ${read('name')}`);
    const body = encodeURIComponent(`${read('message')}\n\n${read('name')}\n${read('email')}`);
    window.location.href = `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`;
    setMessage(`Your email app should open now. Press send there. If nothing opens, write to ${SITE.contactEmail}.`);
  };

  return (
    <section className="sec water" id="contact" data-bg="arcs" style={{ paddingTop: 36 }}>
      <div className="bg" aria-hidden="true" />
      <div className="wrap contact">
        <div>
          <h2>Talk trading, not tips.</h2>
          <p className="lede">Questions about the method, speaking or collaboration are welcome. Never send passwords or money through this form.</p>
          {(SITE.contactEmail || channels.length > 0) && (
            <p style={{ marginTop: 20 }}>
              {SITE.contactEmail && <>Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a><br /></>}
              {channels.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ marginRight: 16 }}>{label}</a>
              ))}
            </p>
          )}
        </div>
        <form ref={form} onSubmit={submit} noValidate>
          <div className="field"><label htmlFor="fName">Name</label><input id="fName" name="name" autoComplete="name" aria-invalid={invalid === 'name'} aria-describedby="contact-msg" /></div>
          <div className="field"><label htmlFor="fEmail">Email address</label><input id="fEmail" name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={invalid === 'email'} aria-describedby="contact-msg" /></div>
          <div className="field"><label htmlFor="fMsg">Message</label><textarea id="fMsg" name="message" aria-invalid={invalid === 'message'} aria-describedby="contact-msg" /></div>
          <button className="btn btn-buoy" type="submit" disabled={!SITE.contactEmail}>Write the email</button>
          <p className="msg" id="contact-msg" aria-live="polite">{message}</p>
        </form>
      </div>
    </section>
  );
}
