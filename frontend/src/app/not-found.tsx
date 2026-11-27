import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: '120px 0', display: 'grid', gap: 18, justifyItems: 'start' }}>
      <h1 style={{ fontSize: 'clamp(2.4rem,6vw,4.5rem)' }}>Page not found</h1>
      <p className="lede">That address does not exist.</p>
      <Link className="btn btn-solid" href="/">Back to the planner</Link>
    </main>
  );
}
