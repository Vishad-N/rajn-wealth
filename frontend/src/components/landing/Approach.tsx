import type { CSSProperties } from 'react';
import { TRADER } from '@/config/site';
import Seam from './Seam';

const STEPS: [number, string, string][] = [
  [60, 'Read the trend', 'Start on the daily chart. Note whether price is trending or ranging.'],
  [42, 'Mark the levels', 'Draw the highs, lows and zones where price reacted before.'],
  [50, 'Check the calendar', 'Look for rate decisions and releases during the planned holding time.'],
  [26, 'Wait for the trigger', 'Enter only when price does what the plan described.'],
  [34, 'Size from the stop', 'Choose the stop first, then calculate lots from the money at risk.'],
  [0, 'Record the result', 'Log the setup, the exit and whether the rules were followed.'],
];

const RULES = [
  'No promise of returns. Any month can lose money.',
  'Losing trades get published alongside winning ones.',
  'A stop goes in with the order and is never moved further away.',
];

/** Only sentences whose facts the owner has supplied are shown. */
function introduction() {
  if (!TRADER.name) return 'Rajn Wealth is built around a written plan: a stop, a target and a position size decided before the order goes in.';
  const sentences = [`I’m ${TRADER.name}${TRADER.city ? `, based in ${TRADER.city}` : ''}.`];
  if (TRADER.since) sentences.push(`I have traded currencies since ${TRADER.since}.`);
  if (TRADER.pairs) sentences.push(`I mainly trade ${TRADER.pairs}${TRADER.timeframes ? ` on the ${TRADER.timeframes} charts` : ''}.`);
  return sentences.join(' ');
}

export default function Approach() {
  const facts = [
    ['Style', TRADER.style],
    ['Usual holding time', TRADER.holdingTime],
    ['Registration or licence', TRADER.licence],
    ['Broker and platform', TRADER.broker],
  ].filter(([, value]) => value);

  return (
    <>
      <section className="sec light" id="about" data-bg="contour">
        <div className="bg" aria-hidden="true" />
        <div className="wrap">
          <div className="about">
            <div className="portrait">
              {TRADER.photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- the owner supplies an arbitrary file
                <img src={TRADER.photo} alt={TRADER.name ? `Portrait of ${TRADER.name}` : 'Portrait'} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <path d="M0 380 40 362 74 374 118 330 150 348 196 296 236 318 282 262 318 280 400 214V500H0Z" fill="#16239c" />
                  <path d="M0 346H400" stroke="#ff5a1f" strokeWidth="4" strokeDasharray="12 9" />
                </svg>
              )}
              <span>{TRADER.name || 'The plan comes first'}</span>
            </div>
            <div>
              <h2>{TRADER.name ? 'Who is behind the trades' : 'How trades get decided'}</h2>
              <p>{introduction()}</p>
              {TRADER.story && <p>{TRADER.story}</p>}
              {facts.length > 0 && (
                <dl className="facts">
                  {facts.map(([term, value]) => (
                    <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              )}
              <ul className="rules">{RULES.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            </div>
          </div>
          <div className="head"><h2>The routine for every trade</h2><p className="lede">Six steps, in this order. If one fails, there is no trade.</p></div>
          <ol className="steps">
            {STEPS.map(([y, title, text]) => (
              <li key={title} style={{ '--y': `${y}px` } as CSSProperties}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Seam kind="swing" from="L" to="D" />
    </>
  );
}
