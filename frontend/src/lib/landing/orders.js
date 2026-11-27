// Ported from waterline-fx.html.

export function initOrders(scope, ui) {
  const { $, calm, clamp } = scope;
  const { segmented } = ui;
  const ex = [100,101.2,99.6,98.1,96.6,97.8,99.4,101.6,104.2,103.1,106.3,108.6,107.4,109.2,111,109.7,108.2,106.4,104.8,105.9,103.7];
  const fx = v => (1.1 + (v-100)*.001).toFixed(4);
  const COPY = {
    market:{title:'Market order', body:'Deals right away at the best price available.', use:'Getting in or out matters more than the exact price.', risk:'In fast or thin markets the fill can be worse than the price you saw.', note:'Buy fills immediately'},
    limit:{title:'Limit order', body:`Waits for your price or a better one. Here a buy waits at ${fx(97)}.`, use:'You have a level in mind and can wait for it.', risk:'Price may never get there, and the order stays unfilled.', note:`Buy limit ${fx(97)}`},
    stop:{title:'Stop loss', body:`Closes the trade at market once price touches the stop. Here a long position has its stop at ${fx(97.5)}.`, use:'Always. It defines the loss before you enter.', risk:'A gap or fast move can close the trade beyond the stop.', note:`Stop loss ${fx(97.5)}`},
    trail:{title:'Trailing stop', body:'Follows price upward and never steps back. Here it sits 50 pips under the highest price so far.', use:'A trade is gaining and you want to keep part of the move.', risk:'A normal pullback wider than the trail will close you out.', note:'Trails 50 pips below the high'}
  };
  function acts(type){
    let high = -Infinity; const level = ex.map(p => { high = Math.max(high,p); return type === 'limit' ? 97 : type === 'stop' ? 97.5 : type === 'trail' ? high - 5 : null; });
    if (type === 'market') return {level, at:0, price:ex[0]};
    const i = ex.findIndex((p,i) => i > 0 && p <= level[i]), price = level[i];
    return {level, price, i, at:i - 1 + (ex[i-1] - price)/(ex[i-1] - ex[i])};
  }
  function plot(type){
    const {level, at, price, i:end} = acts(type), c = COPY[type], X = i => 20 + i*33, V = p => 300 - (p-93)*13.5;
    const pts = ex.map((p,i) => `${X(i)},${V(p)}`).join(' ');
    const d = type === 'market' ? '' : type === 'trail' ? level.slice(0,end).map((l,i) => i ? `H${X(i)}V${V(l)}` : `M${X(0)} ${V(l)}`).join('') + `H${X(at)}` : `M${X(0)} ${V(price)}H${X(ex.length-1)}`;
    const label = `${type === 'stop' || type === 'trail' ? 'Triggers' : 'Fills'} at ${fx(price)}`;
    $('#plot').innerHTML = `<line x1="20" y1="316" x2="680" y2="316" stroke="var(--line)"/><text x="20" y="336">Time</text><text x="20" y="20">${c.note}</text>
      <polygon points="20,316 ${pts} ${X(ex.length-1)},316" fill="var(--accent)" opacity=".13"/><polyline id="trace" points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      ${d ? `<path d="${d}" fill="none" stroke="#ff5a1f" stroke-width="3" stroke-dasharray="8 6"/>` : ''}
      <g id="act"><circle cx="${X(at)}" cy="${V(price)}" r="8" fill="#ff5a1f" stroke="#fff" stroke-width="3"/><text x="${clamp(X(at)-40,20,440)}" y="${V(price) + (type === 'limit' || type === 'stop' ? 42 : 56)}" style="fill:var(--fg);paint-order:stroke;stroke:#fff;stroke-width:5px">${label}</text></g>`;
    $('#plot').setAttribute('aria-label', `${c.title} example. ${label}.`);
    $('#tTitle').textContent = c.title; $('#tBody').textContent = c.body; $('#tUse').textContent = c.use; $('#tRisk').textContent = c.risk;
  }
  segmented($('#types'), v => { plot(v); if (calm.matches) return; const l = $('#trace'), len = l.getTotalLength(); l.animate([{strokeDasharray:len, strokeDashoffset:len},{strokeDasharray:len, strokeDashoffset:0}], {duration:700, easing:'cubic-bezier(.3,.7,.2,1)'}); $('#act').animate([{opacity:0},{opacity:0, offset:.65},{opacity:1}], {duration:900}); });
  plot('market');
}
