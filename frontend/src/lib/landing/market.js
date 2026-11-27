// Ported from waterline-fx.html.
import { EVENTS, PAIR_SHARE as pairData, RATES, RATES_AS_OF } from '@/data/market';

const MAX_RATE = Math.max(...Object.values(RATES).map((x) => x.r));

export function initMarket(scope, ui, { span, clock }) {
  const { $, bind } = scope;
  const { segmented } = ui;
  function bars(el, rows, max, fmt){ $(el).innerHTML = rows.map(([label,v,note]) => `<div class="bar-row" tabindex="0" data-tip="${note || `${label}: ${fmt(v)}`}"><span>${label}</span><span class="track"><i style="width:${v/max*78}%"></i><b>${fmt(v)}</b></span></div>`).join(''); }
  bars('#pairBars', pairData.map(([p,a,b]) => [p,a,`${p}: ${a}% in 2025, ${b}% in 2022`]), 21.2, v => v.toFixed(1) + '%');
  $('#pairTable').innerHTML = '<thead><tr><th>Pair</th><th>2022</th><th>2025</th></tr></thead><tbody>' + pairData.map(([p,a,b]) => `<tr><td>${p}</td><td>${b}%</td><td>${a}%</td></tr>`).join('') + '</tbody>';
  bars('#instBars', [['FX swaps',42],['Spot',31],['Forwards',19],['Options',7]], 42, v => v + '%');
  bars('#hubBars', [['United Kingdom',38],['United States',19],['Singapore',11.8],['Hong Kong',7]], 38, v => v + '%');

  $('#rateBars').innerHTML = Object.entries(RATES).map(([c,x]) => `<div class="bar-row" tabindex="0" data-tip="${x.bank}: ${x.t}, ${x.last}"><span>${c} <small class="fine">${x.bank}</small></span><span class="track"><i style="width:${x.r/MAX_RATE*70}%"></i><b>${x.t}</b></span></div>`).join('');
  const opts = Object.keys(RATES).map(c => `<option>${c}</option>`).join('');
  $('#base').innerHTML = $('#quoteSel').innerHTML = opts; $('#base').value = 'EUR'; $('#quoteSel').value = 'USD';
  function rateGap(){ const a = $('#base').value, b = $('#quoteSel').value, g = RATES[a].r - RATES[b].r;
    $('#gapOut').textContent = a === b ? 'Pick two currencies' : `${g > 0 ? '+' : g < 0 ? '−' : ''}${Math.abs(g).toFixed(2)} points`;
    $('#gapNote').textContent = a === b ? '' : `${a} rate minus ${b} rate for ${a}/${b}. The US figure uses the middle of its range.`; }
  bind($('#base'), 'change', rateGap); bind($('#quoteSel'), 'change', rateGap); rateGap();
  $('#tape').innerHTML = [0,1].map(() => Object.entries(RATES).map(([c,x]) => `<span><b>${x.bank}</b>${x.t}</span>`).join('') + '<span><b>Daily FX turnover</b>$9.6tn, April 2025</span><span><b>Policy rates</b>as of ${RATES_AS_OF}</span>').join('');

  /* ---------- economic calendar (UTC) ---------- */
  let calPick = 'all';
  function calendar(){
    const now = Date.now(), major = ['USD','EUR','GBP','JPY'];
    const list = EVENTS.filter(e => +e.at + (e.allDay ? 86400000 : 0) > now && (calPick === 'all' || (calPick === 'other' ? !major.includes(e.ccy) : e.ccy === calPick))).slice(0,7);
    $('#events').innerHTML = list.length ? list.map((e,i) => {
      const d = e.at.toLocaleDateString([], {day:'numeric', month:'short', ...(e.allDay ? {timeZone:'UTC'} : {})}), t = e.allDay ? 'All day' : clock(e.at), left = e.at - now;
      return `<li class="${i ? '' : 'next'}"><time datetime="${e.at.toISOString()}"><b>${d}</b>${t}</time><span class="ccy">${e.ccy}</span><div><strong>${e.title}</strong><small>${e.note}</small>${i === 0 ? `<small class="countdown">${left > 0 ? 'In ' + span(left) : 'Today'}</small>` : ''}</div></li>`; }).join('')
      : '<li><span></span><span></span><div><strong>No dates left in this list</strong><small>The calendar needs updating. Check the central bank websites.</small></div></li>';
  }
  segmented($('#calFilter'), v => { calPick = v; calendar(); });
  return { bars, calendar };
}
