import type { CSSProperties } from 'react';
import Seam from './Seam';

export default function RiskTools() {
  return (
    <>
<section className="sec dark" id="risk" data-bg="rings">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>Protect the account first</h2><p className="lede">Losses compound against you. A smaller risk per trade keeps a bad week from becoming a hole you cannot climb out of.</p></div>
    <div className="two">
      <div className="card stack">
        <div><h3>Position size calculator</h3><p className="fine">For an account held in US dollars.</p></div>
        <div className="row2">
          <div className="field"><label htmlFor="cPair">Pair</label><select id="cPair"></select></div>
          <div className="field"><label htmlFor="cPrice">Current price</label><input id="cPrice" inputMode="decimal" /></div>
          <div className="field"><label htmlFor="cBal">Account (USD)</label><input id="cBal" inputMode="decimal" defaultValue="10000" /></div>
          <div className="field"><label htmlFor="cRisk">Risk (%)</label><input id="cRisk" inputMode="decimal" defaultValue="1" /></div>
          <div className="field"><label htmlFor="cStop">Stop distance (pips)</label><input id="cStop" inputMode="decimal" defaultValue="25" /></div>
          <div className="field"><label htmlFor="cLev">Leverage (to 1)</label><input id="cLev" inputMode="decimal" defaultValue="30" /></div>
        </div>
        <div className="stats calc-stats" aria-live="polite">
          <div><span>Lots to trade</span><b id="oLots"></b></div>
          <div><span>Money at risk</span><b id="oRisk"></b></div>
          <div><span>Value per pip</span><b id="oPip"></b></div>
          <div><span>Margin needed</span><b id="oMargin"></b></div>
        </div>
        <p className="fine" id="calcNote"></p>
      </div>
      <div className="card stack">
        <div><h3>What a losing streak costs</h3><p className="fine">Risking the same percentage of what is left each time.</p></div>
        <div><div className="slide-head"><label htmlFor="sRisk">Risk per trade</label><output id="oS1" htmlFor="sRisk"></output></div><input type="range" id="sRisk" min="0.5" max="10" step="0.5" defaultValue="2" /></div>
        <div><div className="slide-head"><label htmlFor="sStreak">Losses in a row</label><output id="oS2" htmlFor="sStreak"></output></div><input type="range" id="sStreak" min="1" max="20" step="1" defaultValue="8" /></div>
        <div className="stats" aria-live="polite"><div><span>Account down</span><b id="oDown"></b></div><div><span>Gain needed to get back</span><b id="oBack"></b></div></div>
        <div><h3 style={{ font: '700 1rem var(--body)', marginBottom: '10px' } as CSSProperties}>Gain needed to recover from a loss</h3><div className="bars" id="recBars" style={{ '--lab': '76px' } as CSSProperties}></div></div>
      </div>
    </div>
  </div>
</section>
<Seam kind="wave" from="D" to="L" />
    </>
  );
}
