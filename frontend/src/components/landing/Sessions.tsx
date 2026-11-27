import Seam from './Seam';

export default function Sessions() {
  return (
    <>
<section className="sec dark" id="sessions" data-bg="globe">
  <div className="bg" aria-hidden="true"></div>
  <div className="tape" aria-hidden="true"><div id="tape"></div></div>
  <div className="wrap">
    <div className="head"><h2>Four cities, one market</h2><p className="lede">Currency trading follows the working day around the world. Liquidity is usually deepest while London and New York are both open.</p></div>
    <div className="sess" id="sess"></div>
    <div className="hours" id="hours"></div>
    <div className="market-now"><b id="marketNow"></b><span id="marketNext" className="fine"></span></div>
    <p className="fine" id="tzNote"></p>
  </div>
</section>
<Seam kind="ladder" from="D" to="L" />
    </>
  );
}
