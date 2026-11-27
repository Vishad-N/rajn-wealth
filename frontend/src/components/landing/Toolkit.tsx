import type { ReactNode } from 'react';
import Seam from './Seam';

export default function Toolkit({ platforms }: { platforms?: ReactNode }) {
  return (
    <>
<section className="sec dark" id="tools" data-bg="network">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>Where traders check their facts</h2><p className="lede">Independent websites worth bookmarking. These are not endorsements, and none of them is affiliated with this site.</p></div>
    <ul className="tools">
      <li><a href="https://www.tradingview.com"><strong>TradingView</strong><span>Charts, drawing tools, alerts and an economic calendar.</span></a></li>
      <li><a href="https://www.forexfactory.com/calendar"><strong>Forex Factory</strong><span>A widely used calendar with impact filters, plus a trader forum.</span></a></li>
      <li><a href="https://www.babypips.com"><strong>BabyPips</strong><span>Beginner lessons, a session clock and trading calculators.</span></a></li>
      <li><a href="https://www.myfxbook.com"><strong>Myfxbook</strong><span>Account verification, performance statistics and calculators.</span></a></li>
      <li><a href="https://www.bis.org/statistics/rpfx25_fx.htm"><strong>BIS statistics</strong><span>The official survey behind the market-size figures above.</span></a></li>
      <li><a href="https://www.rbi.org.in"><strong>Reserve Bank of India</strong><span>Rules for Indian residents and the alert list of unauthorised forex platforms.</span></a></li>
    </ul>
    {platforms}
  </div>
</section>
<Seam kind="ma" from="D" to="L" />
    </>
  );
}
