'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/features/context/AuthContext.jsx';
import { SITE } from '@/config/site';
import BrandMark from './BrandMark';

const SECTIONS = [
  ['#planner', 'Planner'], ['#sessions', 'Sessions'], ['#calendar', 'Calendar'], ['#about', 'Approach'],
  ['#risk', 'Risk'], ['#record', 'Results'], ['#learn', 'Learn'],
];

const MEMBER = [
  ['/courses', 'Courses'], ['/read/books', 'Library'], ['/programme', 'Programme'], ['/inner-circle', 'Inner Circle'],
  ['/mentorship', 'Mentorship'], ['/webinar', 'Webinar'], ['/gallery', 'Gallery'],
];

export default function SiteHeader({ landing = false }: { landing?: boolean }) {
  // The ported context is plain JavaScript, so its shape is declared here.
  const auth = useAuth() as unknown as { user: { role: string } | null; logout: () => void };
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The server cannot know who is signed in, so account links appear only after mounting.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const user = mounted ? auth.user : null;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <div className="wrap nav">
          <Link className="logo" href="/"><BrandMark />{SITE.name}</Link>
          <nav aria-label="Main">
            {landing
              ? SECTIONS.map(([href, label]) => <a key={href} href={href}>{label}</a>)
              : MEMBER.slice(0, 5).map(([href, label]) => (
                  <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'true' : undefined}>{label}</Link>
                ))}
          </nav>
          <div className="nav-actions">
            {user?.role === 'ADMIN' && <Link className="btn btn-sm hide-sm" href="/admin/reading">Admin</Link>}
            {user ? (
              <button type="button" className="btn btn-sm hide-sm" onClick={auth.logout}>Log out</button>
            ) : (
              <Link className="btn btn-solid btn-sm hide-sm" href="/login">Log in</Link>
            )}
            <button type="button" className="btn btn-sm" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((value) => !value)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        {open && (
          <div className="menu" id="site-menu">
            <nav className="wrap" aria-label="All pages">
              {MEMBER.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
              <Link href="/#contact" onClick={() => setOpen(false)}>Contact</Link>
              {user?.role === 'ADMIN' && <><Link href="/admin/reading">Admin</Link><Link href="/admin/courses">Admin: courses</Link></>}
              {user
                ? <button type="button" onClick={() => { auth.logout(); setOpen(false); }}>Log out</button>
                : <Link href="/login">Log in</Link>}
            </nav>
          </div>
        )}
        {landing && <div className="progress" id="progress" />}
      </header>
    </>
  );
}
