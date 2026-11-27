import { TRADER } from '@/config/site';
import Seam from './Seam';

export default function Hero() {
  return (
    <>
<section className="sec light hero" data-bg="candles">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="hero-top">
      <h1 id="headline"><span>Plan the</span><span>exit first.</span></h1>
      <div className="hero-copy">
        <p className="lede">{TRADER.name ? `I’m ${TRADER.name}, an independent forex trader. ` : null}Every trade here starts with a stop, a target and a position size. Try it: drag the three lines, then place the practice order.</p>
        <div className="actions"><a className="btn btn-solid" href="#about">See my approach</a><a className="btn" href="#risk">Use the risk tools</a></div>
      </div>
    </div>
    <div className="stage" id="planner">
      <div className="chart-col">
        <div className="chart-bar">
          <div className="quote"><b id="bid">1.10000</b><span id="ask">Ask 1.10008</span><span id="spreadTxt">Spread 0.8 pips</span></div>
          <div className="seg" id="pairs" role="group" aria-label="Currency pair"><span className="ind"></span><button type="button" aria-pressed="true" data-v="0">EUR/USD</button><button type="button" aria-pressed="false" data-v="1">GBP/USD</button><button type="button" aria-pressed="false" data-v="2">USD/JPY</button><button type="button" aria-pressed="false" data-v="3">AUD/USD</button></div>
          <div className="seg" id="speed" role="group" aria-label="Simulation speed"><span className="ind"></span><button type="button" aria-pressed="true" data-v="1">1×</button><button type="button" aria-pressed="false" data-v="4">4×</button></div>
          <button className="icon-btn" id="pause" type="button"></button>
        </div>
        <div className="tank" id="tank">
          <canvas id="chart" role="img" aria-label="Simulated price chart with entry, stop and target levels"></canvas>
          <div className="lv target" data-k="target" role="slider" tabIndex={0} aria-label="Target price"><span></span></div>
          <div className="lv entry" data-k="entry" role="slider" tabIndex={0} aria-label="Entry price"><span></span></div>
          <div className="lv stop" data-k="stop" role="slider" tabIndex={0} aria-label="Stop loss price"><span></span></div>
        </div>
      </div>
      <form className="ticket" id="ticket" noValidate>
        <div className="seg" id="side" role="group" aria-label="Direction"><span className="ind"></span><button type="button" aria-pressed="true" data-v="buy">Buy</button><button type="button" aria-pressed="false" data-v="sell">Sell</button></div>
        <div className="row2">
          <div className="field"><label htmlFor="balance">Account (USD)</label><input id="balance" inputMode="numeric" defaultValue="10000" autoComplete="off" /></div>
          <div className="field"><span id="riskLab">Risk per trade</span><div className="seg" id="riskPct" role="group" aria-labelledby="riskLab"><span className="ind"></span><button type="button" aria-pressed="false" data-v="0.5">0.5%</button><button type="button" aria-pressed="true" data-v="1">1%</button><button type="button" aria-pressed="false" data-v="2">2%</button></div></div>
        </div>
        <dl className="sum">
          <div><dt>Order type</dt><dd id="sType"></dd></div>
          <div><dt>Reward to risk</dt><dd id="sRR"></dd></div>
          <div><dt>Position size</dt><dd id="sLots"></dd></div>
          <div><dt>Loss if stopped</dt><dd id="sLoss"></dd></div>
          <div><dt>Gain at target</dt><dd id="sGain"></dd></div>
        </dl>
        <div className="status" id="status"></div>
        <p className="sr" id="announce" role="status"></p>
        <button className="btn btn-buoy" id="place" type="submit">Place practice order</button>
        <p className="fine" id="journal">Practice journal: no closed trades yet.</p>
      </form>
    </div>
    <p className="fine">Prices are simulated in your browser and are not market quotes. Slippage, gaps, swaps and commission are left out. No money moves.</p>
  </div>
</section>
<Seam kind="candles" from="L" to="D" />
    </>
  );
}
