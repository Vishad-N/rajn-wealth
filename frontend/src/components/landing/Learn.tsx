import Seam from './Seam';

export default function Learn() {
  return (
    <>
<section className="sec light" id="learn" data-bg="glyphs">
  <div className="bg" aria-hidden="true"></div>
  <div className="wrap">
    <div className="head"><h2>The words and orders to know first</h2><p className="lede">Each example below is calculated from the same price path, so you can compare where each order acts.</p></div>
    <div className="card">
      <div className="type-head"><h3>Order types</h3><div className="seg" id="types" role="group" aria-label="Order type"><span className="ind"></span><button type="button" aria-pressed="true" data-v="market">Market</button><button type="button" aria-pressed="false" data-v="limit">Limit</button><button type="button" aria-pressed="false" data-v="stop">Stop loss</button><button type="button" aria-pressed="false" data-v="trail">Trailing stop</button></div></div>
      <div className="type-panel">
        <div className="plot"><svg id="plot" viewBox="0 0 700 340" role="img"></svg></div>
        <div className="type-copy" aria-live="polite"><h3 id="tTitle"></h3><p id="tBody"></p><dl><div><dt>Use it when</dt><dd id="tUse"></dd></div><div><dt>Watch for</dt><dd id="tRisk"></dd></div></dl></div>
      </div>
    </div>
    <dl className="glossary">
      <div><dt>Pip</dt><dd>The usual unit of price movement: 0.0001 for most pairs, 0.01 for yen pairs.</dd></div>
      <div><dt>Spread</dt><dd>The difference between the buying price and the selling price. You pay it on every trade.</dd></div>
      <div><dt>Lot</dt><dd>A standard lot is 100,000 units of the first currency. A micro lot is 1,000.</dd></div>
      <div><dt>Leverage</dt><dd>Controlling a large position with a small deposit. It enlarges losses as much as gains.</dd></div>
      <div><dt>Margin</dt><dd>The deposit your broker holds while a leveraged position is open.</dd></div>
      <div><dt>Swap</dt><dd>The charge or credit for holding a position overnight.</dd></div>
      <div><dt>Slippage</dt><dd>Getting a different price from the one you asked for, common in fast markets.</dd></div>
      <div><dt>Drawdown</dt><dd>How far an account has fallen from its highest point.</dd></div>
    </dl>
  </div>
</section>
<Seam kind="bars" from="L" to="D" />
    </>
  );
}
