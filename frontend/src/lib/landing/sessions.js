// Ported from waterline-fx.html.

export function initSessions(scope) {
  const { $ } = scope;
  const CITIES = [
    {name:'Sydney', tz:'Australia/Sydney', from:7, to:16, watch:'AUD and NZD pairs'},
    {name:'Tokyo', tz:'Asia/Tokyo', from:9, to:18, watch:'JPY pairs'},
    {name:'London', tz:'Europe/London', from:8, to:17, watch:'EUR, GBP and CHF pairs'},
    {name:'New York', tz:'America/New_York', from:8, to:17, watch:'USD and CAD pairs'}
  ];
  const fmts = {};
  function cityTime(date, tz){
    const f = fmts[tz] ||= new Intl.DateTimeFormat('en-US', {timeZone:tz, weekday:'short', hour:'numeric', minute:'numeric', hourCycle:'h23'});
    const p = Object.fromEntries(f.formatToParts(date).map(x => [x.type, x.value]));
    return {day:p.weekday, h:+p.hour % 24 + +p.minute/60};
  }
  /* the trading week runs from Sunday 17:00 to Friday 17:00, New York time */
  function marketOpen(d){ const n = cityTime(d,'America/New_York'); return !(n.day === 'Sat' || (n.day === 'Fri' && n.h >= 17) || (n.day === 'Sun' && n.h < 17)); }
  const isOpen = (c,d) => { if (!marketOpen(d)) return false; const t = cityTime(d,c.tz); return t.h >= c.from && t.h < c.to; };
  const clock = d => d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  const span = ms => { const m = Math.max(1, Math.round(ms/60000)), d = Math.floor(m/1440), h = Math.floor(m%1440/60); return d ? `${d}d ${h}h` : h ? `${h}h ${m%60}m` : `${m}m`; };
  function nextChange(test, from){ const cur = test(from); let t = Math.ceil(from/300000)*300000; for (let i=0;i<2100;i++, t+=300000) if (test(new Date(t)) !== cur) return new Date(t); return null; }
  function sessions(){
    const now = new Date(), start = new Date(now); start.setHours(0,0,0,0);
    const slots = Array.from({length:96}, (_,i) => new Date(+start + i*900000));
    const nowPct = (now - start)/86400000*100;
    const lane = (flags, cls, label) => { let s = '', i = 0; while (i < 96){ if (flags[i]){ let j = i; while (j < 96 && flags[j]) j++; s += `<i style="left:${i/.96}%;width:${(j-i)/.96}%" data-tip="${label}: ${clock(slots[i])} to ${clock(new Date(+start + j*900000))}"></i>`; i = j; } else i++; } return `<div class="lane ${cls}">${s}<b class="nowline" style="left:${nowPct}%"></b></div>`; };
    const flags = CITIES.map(c => slots.map(d => isOpen(c,d)));
    let html = CITIES.map((c,i) => { const on = isOpen(c,now), ch = nextChange(d => isOpen(c,d), now);
      return `<div class="sess-row"><div><h3><span class="dot ${on ? 'on' : ''}"></span>${c.name}</h3><p>${on ? 'Open, closes' : 'Closed, opens'} ${ch ? 'in ' + span(ch - now) : 'later'}. ${c.watch}.</p></div>${lane(flags[i], '', c.name)}</div>`; }).join('');
    const both = slots.map((_,i) => flags[2][i] && flags[3][i]);
    html += `<div class="sess-row"><div><h3>London and New York</h3><p>The busiest overlap, in orange.</p></div>${lane(both, 'sum', 'Overlap')}</div>`;
    $('#sess').innerHTML = html;
    $('#hours').innerHTML = [0,4,8,12,16,20,24].map(h => `<span style="left:${h/.24}%">${String(h%24).padStart(2,'0')}:00</span>`).join('');
    const open = CITIES.filter(c => isOpen(c,now)).map(c => c.name), ch = nextChange(marketOpen, now);
    $('#marketNow').textContent = !marketOpen(now) ? 'The market is closed for the weekend' : open.length ? `Open now: ${open.join(' and ')}` : 'Between major sessions';
    $('#marketNext').textContent = `It is ${clock(now)} where you are.${!marketOpen(now) && ch ? ` Trading resumes in ${span(ch - now)}.` : ''}`;
    $('#tzNote').textContent = `Times shown for ${Intl.DateTimeFormat().resolvedOptions().timeZone}. The white line is now. Session hours are a market convention, and bank holidays are not shown.`;
  }
  return { sessions, span, clock };
}
