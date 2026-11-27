import type { CSSProperties } from 'react';
import Seam from './Seam';

export default function Expectancy() {
  return (
    <>
<section className="sec light" id="edge" data-bg="fib">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>Win rate alone tells you little</h2><p className="lede">What matters is how often you win together with how much you win compared with what you lose. Change both and watch 40 possible futures of 100 trades each.</p></div>
    <div className="card stack">
      <div className="two">
        <div><div className="slide-head"><label htmlFor="wr">Win rate</label><output id="oWr" htmlFor="wr"></output></div><input type="range" id="wr" min="20" max="75" step="1" defaultValue="45" /></div>
        <div><div className="slide-head"><label htmlFor="rr">Average win, in multiples of the loss</label><output id="oRr" htmlFor="rr"></output></div><input type="range" id="rr" min="0.5" max="4" step="0.1" defaultValue="1.6" /></div>
      </div>
      <div className="stats" aria-live="polite">
        <div><span>Win rate needed to break even</span><b id="oBe"></b></div>
        <div><span>Average result per trade</span><b id="oExp"></b></div>
        <div><span>Middle outcome after 100 trades</span><b id="oMed"></b></div>
        <div><span>Typical longest losing streak</span><b id="oStk"></b></div>
      </div>
      <div className="chart"><svg id="sim" viewBox="0 0 1100 340" role="img" aria-label="Simulated account balance across 100 trades"></svg></div>
      <div className="type-head" style={{ margin: '0' } as CSSProperties}><p className="fine">Starting balance 100, risking 1% per trade. The orange line is the middle outcome. This is arithmetic on your inputs, not a forecast.</p><button className="btn btn-sm" id="rerun" type="button">Run it again</button></div>
    </div>
  </div>
</section>
<Seam kind="depth" from="L" to="D" />
    </>
  );
}
