'use client';
import { useState } from 'react';
import { API_URL, apiAsset, usePublic } from '@/lib/publicApi';

type Platform = {
  slug: string; name: string; description: string | null; category: string | null; logo: string | null;
  referralCode: string | null; ctaLabel: string | null; canSignUp: boolean; hasReferralUrl: boolean;
};

function CodeButton({ code }: { code: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setState('copied');
    } catch {
      setState('failed');
    }
  };
  return (
    <button type="button" className="btn btn-sm" onClick={copy}>
      {state === 'copied' ? 'Code copied' : state === 'failed' ? `Copy by hand: ${code}` : `Copy code ${code}`}
    </button>
  );
}

/** Referral platforms from Admin -> Platforms. Hidden when there are none. */
export default function Platforms() {
  const { data } = usePublic<Platform[]>('/platforms');
  if (!data || data.length === 0) return null;

  return (
    <div className="shared" id="platforms">
      <h3>Partner platforms</h3>
      <p className="fine">These are referral links: Rajn Wealth may earn from a sign-up. Check that a platform is authorised where you live before using it.</p>
      <ul className="reviews">
        {data.map((platform) => (
          <li className="card" key={platform.slug}>
            {platform.logo && (
              // eslint-disable-next-line @next/next/no-img-element -- admin-supplied logo
              <img className="plogo" src={apiAsset(platform.logo)} alt="" loading="lazy" />
            )}
            <h3>{platform.name}</h3>
            {platform.category && <p className="fine">{platform.category}</p>}
            {platform.description && <p>{platform.description}</p>}
            <div className="actions">
              {platform.referralCode && <CodeButton code={platform.referralCode} />}
              {platform.canSignUp && (
                <a className="btn btn-sm btn-solid" href={`${API_URL}/go/${encodeURIComponent(platform.slug)}`} target="_blank" rel="noopener noreferrer sponsored">
                  {platform.hasReferralUrl ? platform.ctaLabel || 'Sign up' : 'Open registration'}
                  <span className="sr"> at {platform.name} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
