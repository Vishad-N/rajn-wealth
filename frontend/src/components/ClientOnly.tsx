'use client';
import { Suspense, type ReactNode, useEffect, useState } from 'react';

/**
 * Member pages depend on a token held in the browser, so they render after mounting. This avoids hydration
 * mismatches between a signed-out server render and a signed-in browser.
 */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const loading = <p role="status" className="rd-note">Loading…</p>;
  return mounted ? <Suspense fallback={loading}>{children}</Suspense> : loading;
}
