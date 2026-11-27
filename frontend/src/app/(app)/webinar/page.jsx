'use client';
import Link from 'next/link';
import { useState } from 'react';
import PhoneField from '@/features/components/PhoneField.jsx';
import { COUNTRIES } from '@/features/lib/countries.js';
import { PHONE_ERROR, isValidPhone } from '@/features/lib/phone.js';
import { api } from '@/features/services/api.js';

export default function Webinar() {
  const [form, setForm] = useState({ name: '', email: '', iso: 'IN', phone: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const set = (key) => (value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    const problem = form.name.trim().length < 2 ? 'Enter your name.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? 'Enter a full email address.' : isValidPhone(form.phone) ? '' : PHONE_ERROR;
    if (problem) { setError(problem); return; }
    setError('');
    setStatus('sending');
    try {
      const dial = COUNTRIES.find((c) => c.iso === form.iso)?.dial ?? '';
      await api.post('/webinar/registrations', {
        name: form.name.trim(), email: form.email.trim(), phone: dial + form.phone, country: form.iso, source: 'page',
      });
      setStatus('done');
    } catch (e) {
      setError(e.message);
      setStatus('idle');
    }
  };

  return (
    <section className="rd-section rd-narrow">
      <span className="label">Webinar</span>
      <h1 className="h-l rd-title">Save your seat</h1>
      <p className="rd-lead">Register your interest and the team will send the date and joining details.</p>
      {status === 'done' ? (
        <div className="rd-card" role="status"><p><b>You are registered.</b></p><Link className="btn btn-dark" href="/">Back to the planner</Link></div>
      ) : (
        <form className="rd-card rd-form" onSubmit={submit} noValidate>
          <label className="rd-field"><span>Name</span><input value={form.name} onChange={(e) => set('name')(e.target.value)} autoComplete="name" /></label>
          <label className="rd-field"><span>Email</span><input type="email" value={form.email} onChange={(e) => set('email')(e.target.value)} autoComplete="email" /></label>
          <label className="rd-field">
            <span>Phone number</span>
            <PhoneField id="webinar-phone" iso={form.iso} digits={form.phone} onChange={({ iso, digits }) => setForm((current) => ({ ...current, iso, phone: digits }))} />
            <small>10 digits, numbers only.</small>
          </label>
          {error && <p className="rd-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-lime rd-block" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Register'}</button>
          <p className="rd-note">Your details are stored so the team can contact you about this webinar. See the <Link href="/privacy">privacy policy</Link>.</p>
        </form>
      )}
    </section>
  );
}
