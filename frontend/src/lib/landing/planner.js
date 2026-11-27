// Ported from waterline-fx.html.

export function initPlanner(scope, ui) {
  const { $, $$, calm, clamp, usd, rng, bind, requestAnimationFrame, ResizeObserver, IntersectionObserver } = scope;
  const { segmented } = ui;
  const PAIRS = [
    {code:'EUR/USD', base:1.1,  pip:.0001, dp:5, spread:.8, seed:35,  cur:'EUR'},
    {code:'GBP/USD', base:1.3,  pip:.0001, dp:5, spread:1.1, seed:204, cur:'GBP'},
    {code:'USD/JPY', base:150,  pip:.01,   dp:3, spread:.9, seed:134, cur:'USD'},
    {code:'AUD/USD', base:.66,  pip:.0001, dp:5, spread:1.0, seed:77,  cur:'AUD'}
  ];
  const N = 100, TICK = 480, SPAN = 55, MIN = 8;
  let pr, rand, hist, next, frac = 0, speed = 1, paused = calm.matches;
  let side = 'buy', riskPct = 1, state = 'draft', lv = {}, kind = '', lots = 0, result = null, journal = [];
  /* everything inside the simulator is measured in pips from the pair's base price */
  const toPrice = p => (pr.base + p * pr.pip).toFixed(pr.dp);
  function stepPips(p){ const g = Math.sqrt(-2*Math.log(rand()||1e-9)) * Math.cos(6.2832*rand()); return clamp(p - p*.012 + g*2.300, -48, 48); }
  const bid = () => hist[N-1] + (next - hist[N-1]) * frac;
  const ask = () => bid() + pr.spread;
  const pipValue = (p, price) => p.code === 'USD/JPY' ? 1000 / price : 10;
  const balance = () => clamp(parseFloat($('#balance').value.replace(/[^\d.]/g,'')) || 0, 0, 1e9);
  const stopPips = () => Math.abs(lv.entry - lv.stop);
  const tgtPips = () => Math.abs(lv.target - lv.entry);
  const pv = () => pipValue(pr, pr.base + lv.entry * pr.pip);
  /* round lots down so the loss never exceeds the chosen risk */
  const sizeLots = () => Math.floor(balance() * riskPct / 100 / (stopPips() * pv()) * 100 + 1e-7) / 100;
  const orderKind = () => side === 'buy' ? (lv.entry <= ask() ? 'Buy limit' : 'Buy stop') : (lv.entry >= bid() ? 'Sell limit' : 'Sell stop');
  const dir = () => side === 'buy' ? 1 : -1;
  function defaultPlan(){
    const entry = Math.round((side === 'buy' ? bid() - 6 : bid() + 6) * 10) / 10;
    lv = {entry, stop:entry - 12*dir(), target:entry + 24*dir()};
    lv.stop = clamp(lv.stop,-54,54); lv.target = clamp(lv.target,-54,54);
    if (Math.abs(lv.entry-lv.stop) < MIN) lv.entry = lv.stop + MIN*dir();
    if (Math.abs(lv.target-lv.entry) < MIN) lv.entry = lv.target - MIN*dir();
  }
  function load(i){
    pr = PAIRS[i]; rand = rng(pr.seed); hist = [-6]; while (hist.length < N) hist.push(stepPips(hist.at(-1))); next = stepPips(hist.at(-1)); frac = 0;
    state = 'draft'; result = null; side = 'buy'; defaultPlan();
  }
  const tank = $('#tank'), canvas = $('#chart'), ctx = canvas.getContext('2d');
  const levels = Object.fromEntries($$('.lv').map(e => [e.dataset.k, e]));
  let W = 0, H = 0, AXIS = 74; const PAD = 24;
  const Y = p => PAD + (SPAN - p) / (SPAN*2) * (H - PAD*2);
  const fromY = y => clamp(SPAN - (y - PAD) / (H - PAD*2) * SPAN*2, -54, 54);
  function size(){
    const r = tank.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; AXIS = W < 480 ? 62 : 74;
    tank.style.setProperty('--axis', AXIS + 'px'); canvas.width = W*d; canvas.height = H*d; ctx.setTransform(d,0,0,d,0,0); place(); draw();
  }
  function place(){ for (const k in levels) levels[k].style.top = Y(lv[k]) + 'px'; }
  function draw(){
    if (!W) return;
    const t = calm.matches ? 0 : performance.now()/1000, plot = W - AXIS, nowX = plot*.68, dx = nowX/(N-1), b = bid(), by = Y(b);
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle = '#d3d9ec'; ctx.lineWidth = 1; ctx.font = `600 11.5px ${getComputedStyle(document.body).fontFamily}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    const grid = [-40,-20,0,20,40];
    grid.forEach(p => { const y = Math.round(Y(p))+.5; ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(plot,y); ctx.stroke(); });
    const surface = (off, amp, ph) => {
      ctx.beginPath(); ctx.moveTo(0,H);
      for (let i=0;i<N;i++) ctx.lineTo(Math.max(0,(i-frac)*dx), Y(hist[i]) + off + Math.sin(i*.35+t*2+ph)*amp);
      ctx.lineTo(nowX, by+off);
      for (let x=nowX+6;x<=plot+6;x+=6) ctx.lineTo(Math.min(x,plot), by + off + Math.sin((x-nowX)*.07 - t*2.600 + ph)*(amp+2)*Math.min(1,(x-nowX)/30));
      ctx.lineTo(plot,H); ctx.closePath(); ctx.fill();
    };
    ctx.fillStyle = '#2b41f0'; ctx.globalAlpha = .9; surface(0,.5,0);
    ctx.fillStyle = '#16239c'; ctx.globalAlpha = .55; surface(34,4,4); ctx.globalAlpha = .7; surface(80,5,1);
    /* reward and risk zones, to the right of the current price */
    const zone = (a,z,c) => { ctx.fillStyle = c; ctx.globalAlpha = .42; ctx.fillRect(nowX, Math.min(Y(a),Y(z)), plot-nowX, Math.abs(Y(a)-Y(z))); };
    zone(lv.entry, lv.target, '#2fd39a'); ctx.fillStyle = '#e0362c'; ctx.globalAlpha = .68; ctx.fillRect(nowX, Math.min(Y(lv.entry),Y(lv.stop)), plot-nowX, Math.abs(Y(lv.entry)-Y(lv.stop))); ctx.globalAlpha = 1;
    ctx.fillStyle = '#fff'; ctx.fillRect(plot,0,AXIS,H); ctx.beginPath(); ctx.moveTo(plot+.5,0); ctx.lineTo(plot+.5,H); ctx.stroke();
    const used = [by];
    const tag = (p,bg,fg) => { let y = Y(p); for (const u of used) if (Math.abs(y-u) < 20) y = u + (y >= u ? 20 : -20); used.push(y);
      ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(plot+4,y-9.500,AXIS-8,19,5); ctx.fill(); ctx.fillStyle = fg; ctx.fillText(toPrice(p), plot+AXIS/2, y+.5); };
    ctx.fillStyle = '#4b5474'; grid.forEach(p => { if ([b,lv.entry,lv.stop,lv.target].every(q => Math.abs(Y(p)-Y(q)) > 18)) ctx.fillText(toPrice(p), plot+AXIS/2, Y(p)); });
    tag(lv.entry,'#ff5a1f','#1d0a02'); tag(lv.stop,'#b92d26','#fff'); tag(lv.target,'#06734f','#fff');
    ctx.fillStyle = '#0b1340'; ctx.beginPath(); ctx.roundRect(plot+4,by-9.500,AXIS-8,19,5); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(toPrice(b), plot+AXIS/2, by+.5);
    ctx.beginPath(); ctx.arc(nowX,by,5.500,0,7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#0b1340'; ctx.stroke();
  }
  const say = m => $('#announce').textContent = m;
  /* the plan's original risk and reward are frozen at the moment of entry */
  function openTrade(){ state = 'open'; result = {risk:stopPips(), rr:tgtPips()/stopPips()}; say(`${kind} filled at ${toPrice(lv.entry)}.`); }
  function closeTrade(at, how){
    const pips = (at - lv.entry) * dir(), money = pips * pv() * lots, R = pips / result.risk;
    state = 'closed'; result = {...result, how, money, R, pips};
    journal.push(R);
    const net = journal.reduce((a,c) => a+c, 0);
    $('#journal').textContent = `Practice journal: ${journal.length} closed ${journal.length === 1 ? 'trade' : 'trades'}, net ${net >= 0 ? '+' : '−'}${Math.abs(net).toFixed(2)}R.`;
    say(`${how}. ${money >= 0 ? 'Gain' : 'Loss'} ${usd(Math.abs(money))}.`);
  }
  let dragging = null;
  /* a pending order waits while its line is being dragged; stops and targets on open trades never wait */
  function check(){
    if (state === 'pending' && !dragging){
      const q = side === 'buy' ? ask() : bid(), rises = kind === 'Buy stop' || kind === 'Sell limit';
      if (rises ? q >= lv.entry : q <= lv.entry) openTrade();
    }
    if (state === 'open'){
      const q = side === 'buy' ? bid() : ask();
      if ((q - lv.stop)*dir() <= 0) closeTrade(lv.stop, 'Stopped out'); else if ((q - lv.target)*dir() >= 0) closeTrade(lv.target, 'Target reached');
    }
  }
  function render(){
    const open = state === 'open' || state === 'closed';
    $('#bid').textContent = toPrice(bid()); $('#ask').textContent = 'Ask ' + toPrice(ask()); $('#spreadTxt').textContent = `Spread ${pr.spread.toFixed(1)} pips`;
    if (state === 'draft') kind = orderKind();
    const L = open ? lots : sizeLots(), risk = stopPips(), reward = tgtPips();
    const slPips = (lv.stop - lv.entry)*dir(), loss = slPips * pv() * L;
    const labels = {entry:`${state === 'draft' ? kind : state === 'pending' ? 'Waiting' : 'Entered'} ${toPrice(lv.entry)}`,
      stop:`Stop ${slPips < 0 ? '−' : '+'}${Math.abs(slPips).toFixed(1)} pips`, target:`Target +${reward.toFixed(1)} pips`};
    for (const k in levels){ const e = levels[k]; e.firstChild.textContent = labels[k];
      e.setAttribute('aria-valuemin', toPrice(-54)); e.setAttribute('aria-valuemax', toPrice(54)); e.setAttribute('aria-valuenow', toPrice(lv[k])); e.setAttribute('aria-valuetext', `${labels[k]}, price ${toPrice(lv[k])}`);
      e.classList.toggle('solid', state !== 'draft'); }
    $('#sType').textContent = kind;
    const rr = open ? result.rr : reward / risk;
    $('#sRR').textContent = rr.toFixed(2) + ' to 1';
    $('#sLots').textContent = L >= .01 ? L.toFixed(2) + ' lots' : 'Below 0.01 lot';
    $('#sLoss').textContent = slPips < 0 ? usd(-loss) : `Locked gain ${usd(loss)}`;
    $('#sGain').textContent = usd(reward * pv() * L);
    const box = $('#status'); let html, cls = '';
    if (state === 'closed'){ cls = result.money >= 0 ? 'win' : 'loss'; html = `<strong>${result.how}: ${result.R >= 0 ? '+' : '−'}${Math.abs(result.R).toFixed(2)}R</strong>${result.money >= 0 ? 'Gained' : 'Lost'} ${usd(Math.abs(result.money))} (${Math.abs(result.pips).toFixed(1)} pips).`; }
    else if (state === 'open'){ const now = ((side === 'buy' ? bid() : ask()) - lv.entry)*dir(), m = now*pv()*lots; html = `<strong>Position open</strong>Floating <span class="num ${m >= 0 ? 'up' : 'down'}">${m >= 0 ? '+' : '−'}${usd(Math.abs(m))}</span>. The stop can only move closer to profit.`; }
    else if (L < .01) html = '<strong>Position too small</strong>Raise the balance or risk, or tighten the stop.';
    else if (state === 'pending') html = `<strong>${kind} waiting</strong>It fills when the ${side === 'buy' ? 'ask' : 'bid'} reaches ${toPrice(lv.entry)}.`;
    else if (rr < 1) html = '<strong>Reward is smaller than risk</strong>You would need to win more than half your trades just to break even.';
    else html = `<strong>Plan ready</strong>Break-even win rate for this plan is ${(100/(1+rr)).toFixed(0)}%, before costs.`;
    if (box.dataset.h !== html){ box.innerHTML = html; box.dataset.h = html; }
    box.className = 'status ' + cls;
    const btn = $('#place'), label = state === 'draft' ? 'Place practice order' : state === 'pending' ? 'Cancel order' : state === 'open' ? 'Close position now' : 'Plan another trade';
    if (btn.textContent !== label) btn.textContent = label;
  }
  function move(k, v){
    const d = dir();
    if (state === 'closed') return;
    v = clamp(v, -54, 54);
    if (state === 'open'){
      if (k === 'entry') return;
      const q = side === 'buy' ? bid() : ask();
      if (k === 'stop'){ if ((v - lv.stop)*d < 0) return; v = d > 0 ? Math.min(v, q - 1) : Math.max(v, q + 1); if ((v - lv.stop)*d < 0) return; }
      else v = d > 0 ? Math.max(v, q + 1, lv.entry + MIN) : Math.min(v, q - 1, lv.entry - MIN);
      lv[k] = v;
    } else if (k === 'entry'){
      const lo = Math.max(-54 - (lv.stop-lv.entry), -54 - (lv.target-lv.entry)), hi = Math.min(54 - (lv.stop-lv.entry), 54 - (lv.target-lv.entry));
      v = clamp(v, lo, hi); const delta = v - lv.entry; lv.entry = v; lv.stop += delta; lv.target += delta;
      if (state === 'pending') kind = orderKind();
    } else {
      const away = k === 'stop' ? -d : d;
      lv[k] = away > 0 ? Math.max(v, lv.entry + MIN) : Math.min(v, lv.entry - MIN);
    }
    lv[k] = Math.round(lv[k]*10)/10;
    if (state === 'pending') lots = sizeLots();
    place(); render(); draw();
  }
  for (const k in levels){
    const el = levels[k]; let grab = 0;
    bind(el, 'pointerdown', e => { if (e.button) return; dragging = k; grab = e.clientY - tank.getBoundingClientRect().top - Y(lv[k]); el.setPointerCapture(e.pointerId); el.focus({preventScroll:true}); e.preventDefault(); });
    bind(el, 'pointermove', e => { if (dragging === k) move(k, fromY(e.clientY - tank.getBoundingClientRect().top - grab)); });
    ['pointerup','pointercancel','lostpointercapture'].forEach(n => bind(el, n, () => { dragging = null; }));
    bind(el, 'keydown', e => { const d = {ArrowUp:.5, ArrowRight:.5, ArrowDown:-.5, ArrowLeft:-.5, PageUp:5, PageDown:-5}[e.key]; if (d === undefined) return; e.preventDefault(); move(k, lv[k] + d); });
  }
  const sideSeg = segmented($('#side'), v => {
    if (v === side) return; if (state === 'open'){ sideSeg.set(side); say('Close the open position before changing direction.'); return; }
    side = v; state = 'draft'; result = null; defaultPlan(); place(); render(); draw();
  });
  segmented($('#pairs'), v => { if (state === 'pending' || state === 'open') say('Practice trade cleared for the new pair.'); load(+v); sideSeg.set('buy'); place(); render(); draw(); });
  segmented($('#speed'), v => speed = +v);
  const riskSeg = segmented($('#riskPct'), v => { if (state === 'open'){ riskSeg.set(riskPct); say('Size is fixed while a position is open.'); return; } riskPct = +v; if (state === 'pending') lots = sizeLots(); render(); });
  bind($('#balance'), 'input', () => { if (state === 'pending') lots = sizeLots(); render(); });
  bind($('#ticket'), 'submit', e => {
    e.preventDefault();
    if (state === 'draft'){
      kind = orderKind(); lots = sizeLots(); if (lots < .01) return;
      state = 'pending'; result = null; say(`${kind} placed at ${toPrice(lv.entry)}.`);
    } else if (state === 'pending'){ state = 'draft'; say('Order cancelled.'); }
    else if (state === 'open') closeTrade((side === 'buy' ? bid() : ask()), 'Closed early');
    else { state = 'draft'; result = null; defaultPlan(); }
    place(); render(); draw();
  });
  const pauseBtn = $('#pause');
  function pauseIcon(){ pauseBtn.setAttribute('aria-label', paused ? 'Play prices' : 'Pause prices'); pauseBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paused ? '<path d="M7 4l13 8-13 8z"/>' : '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'}</svg>`; }
  bind(pauseBtn, 'click', () => { paused = !paused; pauseIcon(); });
  let onScreen = true, prevT = performance.now(), lastR = 0;
  new IntersectionObserver(([e]) => onScreen = e.isIntersecting).observe(tank);
  function loop(t){
    const dt = Math.min(t - prevT, 100); prevT = t;
    if (onScreen){
      if (!paused){ frac += dt/TICK*speed; if (frac >= 1){ frac = 1; check(); hist.shift(); hist.push(next); next = stepPips(next); frac = 0; } check(); }
      if (t - lastR > 120){ render(); lastR = t; }
      if (!calm.matches || !paused) draw();
    }
    requestAnimationFrame(loop);
  }
  load(0); pauseIcon();
  new ResizeObserver(size).observe(tank); size(); render(); requestAnimationFrame(loop);
  document.fonts?.ready.then(() => draw());
}
