'use client';
// The ported feature pages were written for react-router. This is the small part of its API they use,
// implemented on the Next.js App Router.
import NextLink from 'next/link';
import { useParams, usePathname, useRouter, useSearchParams as useNextSearchParams } from 'next/navigation';
import { createElement, useCallback, useEffect, useMemo } from 'react';

export { useParams };

export function Link({ to, state, ...rest }) {
  return createElement(NextLink, { href: to, ...rest });
}

export function useNavigate() {
  const router = useRouter();
  return useCallback((to, { replace = false } = {}) => {
    if (typeof to === 'number') window.history.go(to);
    else if (replace) router.replace(to);
    else router.push(to);
  }, [router]);
}

export function useLocation() {
  const pathname = usePathname();
  const query = useNextSearchParams().toString();
  return useMemo(
    () => ({ pathname, search: query ? `?${query}` : '', hash: typeof window === 'undefined' ? '' : window.location.hash }),
    [pathname, query],
  );
}

export function useSearchParams() {
  const pathname = usePathname();
  const params = useNextSearchParams();
  const navigate = useNavigate();
  const setParams = useCallback((next, options) => {
    // Read the live URL so two updates in a row never start from a stale value.
    const current = new URLSearchParams(window.location.search);
    const value = new URLSearchParams(typeof next === 'function' ? next(current) : next).toString();
    navigate(value ? `${pathname}?${value}` : pathname, options);
  }, [navigate, pathname]);
  return [params, setParams];
}

export function Navigate({ to, replace }) {
  const navigate = useNavigate();
  useEffect(() => { navigate(to, { replace }); }, [navigate, to, replace]);
  return null;
}
