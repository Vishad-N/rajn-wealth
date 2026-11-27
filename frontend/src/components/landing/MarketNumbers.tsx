import type { CSSProperties } from 'react';
import Seam from './Seam';

export default function MarketNumbers() {
  return (
    <>
<section className="sec light" id="market" data-bg="dots">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>The size of the water you trade in</h2><p className="lede">Figures from the Bank for International Settlements survey, which measures the over-the-counter currency market every three years.</p></div>
    <div className="big">
      <div><b>$9.6tn</b><span>traded per day, April 2025</span></div>
      <div><b>+28%</b><span>growth since April 2022</span></div>
      <div><b>89.2%</b><span>of trades have the US dollar on one side</span></div>
      <div><b>31%</b><span>of turnover is spot, the rest mostly swaps and forwards</span></div>
    </div>
    <div className="two">
      <div className="card">
        <h3>Most traded pairs</h3><p>Share of global daily turnover, April 2025.</p>
        <div className="bars" id="pairBars"></div>
        <details className="data"><summary>Show as a table, with 2022</summary><table id="pairTable"></table></details>
      </div>
      <div className="stack">
        <div className="card"><h3>What gets traded</h3><p>Share by instrument.</p><div className="bars" id="instBars" style={{ '--lab': '128px' } as CSSProperties}></div></div>
        <div className="card"><h3>Where it gets traded</h3><p>Share by trading centre. These four make up about three quarters.</p><div className="bars" id="hubBars" style={{ '--lab': '128px' } as CSSProperties}></div></div>
      </div>
    </div>
    <p className="fine" style={{ marginTop: '20px' } as CSSProperties}>Source: <a href="https://www.bis.org/statistics/rpfx25_fx.htm">BIS Triennial Survey 2025</a>, preliminary results published 30 September 2025. Final results followed in June 2026. Pair shares as tabulated from that survey by <a href="https://www.businesswire.com/news/home/20251001844788/en">CompareForexBrokers</a>.</p>
  </div>
</section>
<Seam kind="ruler" from="L" to="D" />
    </>
  );
}
