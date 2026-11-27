'use client';
import { useEffect, useState } from 'react';

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1').replace(/\/$/, '');

/** API file paths are relative ("/gallery/…"); static ones are already absolute. */
export const apiAsset = (path: string) => (path.startsWith('/') ? `${API_URL}${path}` : path);

/**
 * Public, no-login content. `data` stays null while loading AND when the API is unreachable
 * (Render may be waking up), so optional sections simply stay hidden. `failed` lets a full page say so.
 */
export function usePublic<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}${path}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((body: T) => setData(body))
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
      });
    return () => controller.abort();
  }, [path]);

  return { data, failed };
}
