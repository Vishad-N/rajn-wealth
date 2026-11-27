// Ported from waterline-fx.html.

export function initExpectancy(scope, ui) {
  const { $, clamp, rng, bind } = scope;
  const { showTip, hideTip } = ui;
  const fillRange = el => el.style.setProperty('--p', (el.value - el.min)/(el.max - el.min)*100 + '%');
  let simSeed = 5, simData = null;
  function simulate(){
    const w = +$('#wr').value/100, rr = +$('#rr').value, r = rng(simSeed);
    const runs = [], streaks = [];
    for (let k=0;k<40;k++){ let b = 100, run = [b], cur = 0, worst = 0; for (let i=0;i<100;i++){ const won = r() < w; b *= 1 + (won ? rr : -1)*.01; cur = won ? 0 : cur+1; worst = Math.max(worst,cur); run.push(b); } runs.push(run); streaks.push(worst); }
    const mid = a => { const s = [...a].sort((x,y) => x-y); return (s[19] + s[20])/2; };
    const median = runs[0].map((_,i) => mid(runs.map(x => x[i])));
    const E = w*rr - (1-w);
    $('#oWr').textContent = Math.round(w*100) + '%'; $('#oRr').textContent = rr.toFixed(1) + '×';
    $('#oBe').textContent = (100/(1+rr)).toFixed(1) + '%';
    $('#oExp').textContent = (E >= 0 ? '+' : '−') + Math.abs(E).toFixed(2) + 'R'; $('#oExp').className = E >= 0 ? 'up' : 'down';
    $('#oMed').textContent = median[100].toFixed(0); $('#oStk').textContent = Math.round(mid(streaks)) + ' trades';
    [$('#wr'),$('#rr')].forEach(fillRange);
    const all = runs.flat(), lo = Math.floor(Math.min(...all)/10)*10, hi = Math.ceil(Math.max(...all)/10)*10;
    const W = Math.max(280, $('#sim').parentElement.clientWidth), H = W < 600 ? 260 : 340, bottom = H - 40, step = (W - 60)/100;
    $('#sim').setAttribute('viewBox', `0 0 ${W} ${H}`);
    const X = i => 46 + i*step, Yv = v => bottom - (v - lo)/(hi - lo || 1)*(bottom - 20);
    const pts = a => a.map((v,i) => `${X(i).toFixed(1)},${Yv(v).toFixed(1)}`).join(' ');
    const ticks = [0,1,2,3,4].map(k => lo + (hi-lo)*k/4);
    $('#sim').innerHTML = ticks.map(v => `<line x1="46" x2="${W-14}" y1="${Yv(v)}" y2="${Yv(v)}" stroke="var(--line)"/><text x="38" y="${Yv(v)+4}" text-anchor="end">${Math.round(v)}</text>`).join('')
      + [0,25,50,75,100].map(i => `<text x="${X(i)}" y="${H-14}" text-anchor="${i === 100 ? 'end' : 'middle'}">${i === 100 && W >= 600 ? 'Trade 100' : i}</text>`).join('')
      + runs.map(a => `<polyline points="${pts(a)}" fill="none" stroke="var(--accent)" stroke-width="1" opacity=".22"/>`).join('')
      + `<line x1="46" x2="${W-14}" y1="${Yv(100)}" y2="${Yv(100)}" stroke="var(--fg)" stroke-dasharray="5 5"/><polyline points="${pts(median)}" fill="none" stroke="#ff5a1f" stroke-width="3" stroke-linejoin="round"/><line id="cross" y1="20" y2="${bottom}" stroke="var(--fg)" opacity="0"/>`;
    simData = {runs, median, X, W, step};
  }
  bind($('#sim'), 'pointermove', e => { const r = $('#sim').getBoundingClientRect(), x = (e.clientX - r.left)/r.width*simData.W, i = clamp(Math.round((x-46)/simData.step),0,100), c = $('#cross');
    c.setAttribute('x1',simData.X(i)); c.setAttribute('x2',simData.X(i)); c.setAttribute('opacity',.5);
    const col = simData.runs.map(a => a[i]); showTip(`Trade ${i}: middle ${simData.median[i].toFixed(1)}, range ${Math.min(...col).toFixed(1)} to ${Math.max(...col).toFixed(1)}`, e.clientX, e.clientY); });
  bind($('#sim'), 'pointerleave', () => { $('#cross')?.setAttribute('opacity',0); hideTip(); });
  bind($('#wr'), 'input', simulate); bind($('#rr'), 'input', simulate);
  bind($('#rerun'), 'click', () => { simSeed++; simulate(); });
  simulate();
  return { simulate };
}
