import Link from 'next/link';
import { SITE } from '@/config/site';

const COLUMNS: [string, [string, string][]][] = [
  ['Tools', [['/#planner', 'Trade planner'], ['/#sessions', 'Sessions'], ['/#calendar', 'Calendar and rates'], ['/#risk', 'Risk tools']]],
  ['Learn', [['/courses', 'Courses'], ['/read/books', 'Library'], ['/webinar', 'Webinar'], ['/inner-circle', 'Inner Circle']]],
  ['Legal', [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/refund', 'Refunds'], ['/risk-disclosure', 'Risk disclosure']]],
];

export default function SiteFooter({ sea = false }: { sea?: boolean }) {
  return (
    <footer>
      <div className="wrap foot">
        {COLUMNS.map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
        ))}
        <div className="risk">
          <h3>Risk warning</h3>
          <p>Trading foreign exchange on margin carries a high risk of loss and is not suitable for everyone. You can lose all of your money, and with some brokers more than you deposit. A stop loss may fill at a worse price than you set.</p>
          <p>Everything here is general education. It is not financial advice, a recommendation or an offer to manage money. Past results do not predict future results.</p>
        </div>
      </div>
      {sea && (
        // The footer tide is animated by lib/landing/sea.js.
        <div className="sea" aria-hidden="true">
          <svg id="sea" viewBox="0 0 1200 220">
            <defs><clipPath id="above"><path id="clipA" /></clipPath><clipPath id="below"><path id="clipB" /></clipPath></defs>
            <g clipPath="url(#above)"><text x="12" y="180" textLength="1176" lengthAdjust="spacingAndGlyphs" fill="currentColor">{SITE.name}</text></g>
            <path id="seaFill" fill="#2b41f0" />
            <g clipPath="url(#below)"><text id="under" x="12" y="180" textLength="1176" lengthAdjust="spacingAndGlyphs" fill="#fff">{SITE.name}</text></g>
            <path id="seaLine" fill="none" stroke="#ff5a1f" strokeWidth="3" />
          </svg>
        </div>
      )}
      <div className="legal"><div className="wrap"><span>© {new Date().getFullYear()} {SITE.name}</span><span>Education only. Not financial advice.</span></div></div>
    </footer>
  );
}
