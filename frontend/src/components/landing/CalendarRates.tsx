import type { CSSProperties } from 'react';
import Seam from './Seam';

export default function CalendarRates() {
  return (
    <>
<section className="sec dark" id="calendar" data-bg="grid">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>Know what is coming before you enter</h2><p className="lede">Rate decisions and major US releases can move prices sharply. I check this list before holding any position.</p></div>
    <div className="two">
      <div className="card">
        <h3>Next events</h3><p>Shown in your local time.</p>
        <div className="seg" id="calFilter" role="group" aria-label="Filter by currency"><span className="ind"></span><button type="button" aria-pressed="true" data-v="all">All</button><button type="button" aria-pressed="false" data-v="USD">USD</button><button type="button" aria-pressed="false" data-v="EUR">EUR</button><button type="button" aria-pressed="false" data-v="GBP">GBP</button><button type="button" aria-pressed="false" data-v="JPY">JPY</button><button type="button" aria-pressed="false" data-v="other">Others</button></div>
        <ol className="cal" id="events"></ol>
      </div>
      <div className="stack">
        <div className="card">
          <h3>Central bank policy rates</h3><p>As of 25 November 2026.</p>
          <div className="bars" id="rateBars" style={{ '--lab': '84px' } as CSSProperties}></div>
        </div>
        <div className="card">
          <h3>Rate gap between two currencies</h3><p>The gap feeds into overnight swap charges. Your broker sets the actual amount.</p>
          <div className="row2"><div className="field"><label htmlFor="base">Base</label><select id="base"></select></div><div className="field"><label htmlFor="quoteSel">Quote</label><select id="quoteSel"></select></div></div>
          <output className="gap-out" id="gapOut"></output><span className="fine" id="gapNote"></span>
        </div>
      </div>
    </div>
    <p className="fine" style={{ marginTop: '20px' } as CSSProperties}>Checked on 25 November 2026. Dates can change, so confirm with the <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">Federal Reserve</a>, <a href="https://www.bls.gov/schedule/2026/12_sched_list.htm">US Bureau of Labor Statistics</a> and each central bank. Rates and non-US dates compiled by <a href="https://interestratedecision.com/calendar/">interestratedecision.com</a>.</p>
  </div>
</section>
<Seam kind="channel" from="D" to="L" />
    </>
  );
}
